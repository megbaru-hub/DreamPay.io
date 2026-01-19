import { NextResponse } from 'next/server'
import { createServerSupabaseClient, STORAGE_BUCKETS, getStorageUrl } from '@/lib/supabase'
import { comfyUI, buildDreamWorkflow, build3DSceneWorkflow } from '@/lib/comfyui'

export const dynamic = 'force-dynamic'

// Dream data interface
interface DreamRecord {
    id: string
    description: string
    status: string
    is_4k: boolean
    [key: string]: unknown
}

// This endpoint processes dreams through the AI pipeline
// It should be called by a cron job or background worker

export async function POST(request: Request) {
    try {
        // Verify internal API key
        const authHeader = request.headers.get('authorization')
        const apiKey = process.env.INTERNAL_API_KEY

        if (!apiKey || authHeader !== `Bearer ${apiKey}`) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await request.json()
        const { dream_id } = body

        if (!dream_id) {
            return NextResponse.json(
                { error: 'Dream ID is required' },
                { status: 400 }
            )
        }

        const supabase = createServerSupabaseClient()

        // Fetch dream
        const { data: dreamData, error: fetchError } = await supabase
            .from('dreams')
            .select('*')
            .eq('id', dream_id)
            .single()

        if (fetchError || !dreamData) {
            return NextResponse.json(
                { error: 'Dream not found' },
                { status: 404 }
            )
        }

        const dream = dreamData as DreamRecord

        if (dream.status !== 'processing') {
            return NextResponse.json(
                { error: 'Dream is not in processing state' },
                { status: 400 }
            )
        }

        // Check ComfyUI availability
        const isComfyUIAvailable = await comfyUI.healthCheck()

        if (!isComfyUIAvailable) {
            console.error('ComfyUI is not available')
            return NextResponse.json(
                { error: 'AI processing service unavailable' },
                { status: 503 }
            )
        }

        console.log(`Starting AI generation for dream: ${dream_id}`)

        // Step 1: Generate video from dream description
        const videoWorkflow = buildDreamWorkflow(dream.description, {
            is4K: dream.is_4k,
        })

        const videoPromptResult = await comfyUI.queuePrompt(videoWorkflow)
        console.log(`Video generation queued: ${videoPromptResult.prompt_id}`)

        // Wait for video completion
        const videoResult = await comfyUI.waitForCompletion(videoPromptResult.prompt_id)

        // Get video output
        let videoUrl: string | null = null
        let thumbnailUrl: string | null = null

        for (const nodeId in videoResult.outputs) {
            const output = videoResult.outputs[nodeId]

            if (output.images?.length) {
                const image = output.images[0]
                // Download and upload to Supabase Storage
                const blob = await comfyUI.downloadOutput(image.filename, image.subfolder, image.type)
                const imagePath = `${dream_id}/thumbnail.png`

                const { error: uploadError } = await supabase.storage
                    .from(STORAGE_BUCKETS.DREAM_THUMBNAILS)
                    .upload(imagePath, blob, { upsert: true })

                if (!uploadError) {
                    thumbnailUrl = getStorageUrl(STORAGE_BUCKETS.DREAM_THUMBNAILS, imagePath)
                }
            }

            if (output.videos?.length) {
                const video = output.videos[0]
                const blob = await comfyUI.downloadOutput(video.filename, video.subfolder, video.type)
                const videoPath = `${dream_id}/dream.mp4`

                const { error: uploadError } = await supabase.storage
                    .from(STORAGE_BUCKETS.DREAM_VIDEOS)
                    .upload(videoPath, blob, { upsert: true })

                if (!uploadError) {
                    videoUrl = getStorageUrl(STORAGE_BUCKETS.DREAM_VIDEOS, videoPath)
                }
            }
        }

        console.log(`Video generation complete: ${videoUrl}`)

        // Step 2: Generate 3D scene
        let sceneGlbUrl: string | null = null

        try {
            const sceneWorkflow = build3DSceneWorkflow(dream.description)
            const scenePromptResult = await comfyUI.queuePrompt(sceneWorkflow)

            console.log(`3D scene generation queued: ${scenePromptResult.prompt_id}`)

            const sceneResult = await comfyUI.waitForCompletion(scenePromptResult.prompt_id)

            for (const nodeId in sceneResult.outputs) {
                const output = sceneResult.outputs[nodeId]

                if (output.gltf?.length) {
                    const gltf = output.gltf[0]
                    const blob = await comfyUI.downloadOutput(gltf.filename, gltf.subfolder, gltf.type)
                    const scenePath = `${dream_id}/scene.glb`

                    const { error: uploadError } = await supabase.storage
                        .from(STORAGE_BUCKETS.DREAM_SCENES)
                        .upload(scenePath, blob, { upsert: true })

                    if (!uploadError) {
                        sceneGlbUrl = getStorageUrl(STORAGE_BUCKETS.DREAM_SCENES, scenePath)
                    }
                }
            }

            console.log(`3D scene generation complete: ${sceneGlbUrl}`)
        } catch (error) {
            console.error('3D scene generation failed:', error)
            // Continue without 3D scene
        }

        // Step 3: Content moderation
        let moderationStatus: 'safe' | 'mature' | 'flagged' = 'safe'
        let moderationNotes: string | null = null

        try {
            const moderationResult = await moderateContent(dream.description, thumbnailUrl)
            moderationStatus = moderationResult.status
            moderationNotes = moderationResult.notes
        } catch (error) {
            console.error('Moderation check failed:', error)
        }

        // Update dream with generated assets
        const updateData: Record<string, unknown> = {
            status: moderationStatus === 'flagged' ? 'flagged' : 'live',
            video_url: videoUrl,
            thumbnail_url: thumbnailUrl,
            scene_glb: sceneGlbUrl,
            moderation_status: moderationStatus,
            moderation_notes: moderationNotes,
            published_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        }

        const { error: updateError } = await supabase
            .from('dreams')
            .update(updateData as never)
            .eq('id', dream_id)

        if (updateError) {
            throw updateError
        }

        // If flagged, add to moderation queue
        if (moderationStatus === 'flagged') {
            await supabase.from('moderation_queue').insert({
                dream_id,
                reason: moderationNotes || 'Auto-flagged by AI moderation',
                auto_flagged: true,
                ai_confidence: 0.8,
            } as never)
        }

        return NextResponse.json({
            success: true,
            dream_id,
            video_url: videoUrl,
            thumbnail_url: thumbnailUrl,
            scene_glb: sceneGlbUrl,
            status: updateData.status,
        })
    } catch (error) {
        console.error('AI processing error:', error)

        // Try to mark dream as failed
        if (error instanceof Error) {
            try {
                const body = await request.json()
                const supabase = createServerSupabaseClient()
                await supabase
                    .from('dreams')
                    .update({
                        status: 'rejected',
                        moderation_notes: `Generation failed: ${error.message}`,
                    } as never)
                    .eq('id', body.dream_id)
            } catch { }
        }

        return NextResponse.json(
            { error: 'AI processing failed' },
            { status: 500 }
        )
    }
}

// Content moderation using HuggingFace free models
async function moderateContent(
    text: string,
    imageUrl?: string | null
): Promise<{ status: 'safe' | 'mature' | 'flagged'; notes: string | null }> {
    const HF_API_KEY = process.env.HUGGINGFACE_API_KEY

    if (!HF_API_KEY) {
        // Skip moderation if no API key
        return { status: 'safe', notes: null }
    }

    try {
        // Text moderation using toxic-bert
        const textResponse = await fetch(
            'https://api-inference.huggingface.co/models/unitary/toxic-bert',
            {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${HF_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ inputs: text }),
            }
        )

        if (textResponse.ok) {
            const textResult = await textResponse.json()

            // Check for toxic content
            if (Array.isArray(textResult) && textResult[0]) {
                const toxicLabels = textResult[0].filter(
                    (r: { label: string; score: number }) =>
                        r.score > 0.7 && ['toxic', 'severe_toxic', 'threat', 'insult'].includes(r.label)
                )

                if (toxicLabels.length > 0) {
                    return {
                        status: 'flagged',
                        notes: `Potential harmful content detected: ${toxicLabels.map((l: { label: string }) => l.label).join(', ')}`,
                    }
                }
            }
        }

        // Image moderation (if image URL provided)
        if (imageUrl) {
            const imageResponse = await fetch(
                'https://api-inference.huggingface.co/models/Falconsai/nsfw_image_detection',
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${HF_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ url: imageUrl }),
                }
            )

            if (imageResponse.ok) {
                const imageResult = await imageResponse.json()

                // Check for NSFW content
                if (Array.isArray(imageResult)) {
                    const nsfwScore = imageResult.find((r: { label: string }) => r.label === 'nsfw')?.score || 0

                    if (nsfwScore > 0.8) {
                        return {
                            status: 'flagged',
                            notes: 'Potential NSFW image content detected',
                        }
                    } else if (nsfwScore > 0.5) {
                        return {
                            status: 'mature',
                            notes: 'Mature content detected',
                        }
                    }
                }
            }
        }

        return { status: 'safe', notes: null }
    } catch (error) {
        console.error('Moderation API error:', error)
        return { status: 'safe', notes: null } // Fail open
    }
}

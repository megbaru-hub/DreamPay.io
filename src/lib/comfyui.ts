// ComfyUI Integration Service
// This module handles communication with ComfyUI for AI-powered dream generation

interface ComfyUIWorkflow {
    prompt: object
    extra_data?: object
}

interface QueueResponse {
    prompt_id: string
    node_errors?: object
}

interface HistoryResponse {
    [promptId: string]: {
        status: {
            status_str: string
            completed: boolean
            messages: Array<[string, object]>
        }
        outputs: {
            [nodeId: string]: {
                images?: Array<{ filename: string; subfolder: string; type: string }>
                videos?: Array<{ filename: string; subfolder: string; type: string }>
                gltf?: Array<{ filename: string; subfolder: string; type: string }>
            }
        }
    }
}

const COMFYUI_API_URL = process.env.COMFYUI_API_URL || 'http://localhost:8188'

export class ComfyUIService {
    private baseUrl: string

    constructor(baseUrl?: string) {
        this.baseUrl = baseUrl || COMFYUI_API_URL
    }

    // Check if ComfyUI server is running
    async healthCheck(): Promise<boolean> {
        try {
            const response = await fetch(`${this.baseUrl}/system_stats`)
            return response.ok
        } catch {
            return false
        }
    }

    // Queue a workflow for processing
    async queuePrompt(workflow: ComfyUIWorkflow): Promise<QueueResponse> {
        const response = await fetch(`${this.baseUrl}/prompt`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(workflow),
        })

        if (!response.ok) {
            throw new Error(`Failed to queue prompt: ${response.statusText}`)
        }

        return response.json()
    }

    // Get history/status of a prompt
    async getHistory(promptId: string): Promise<HistoryResponse> {
        const response = await fetch(`${this.baseUrl}/history/${promptId}`)

        if (!response.ok) {
            throw new Error(`Failed to get history: ${response.statusText}`)
        }

        return response.json()
    }

    // Wait for a prompt to complete
    async waitForCompletion(promptId: string, maxWaitMs = 300000): Promise<HistoryResponse[string]> {
        const startTime = Date.now()
        const pollInterval = 2000 // 2 seconds

        while (Date.now() - startTime < maxWaitMs) {
            const history = await this.getHistory(promptId)
            const result = history[promptId]

            if (result?.status?.completed) {
                return result
            }

            await new Promise(resolve => setTimeout(resolve, pollInterval))
        }

        throw new Error('Prompt processing timeout')
    }

    // Get output file URL
    getOutputUrl(filename: string, subfolder: string, type: string): string {
        return `${this.baseUrl}/view?filename=${filename}&subfolder=${subfolder}&type=${type}`
    }

    // Download output file
    async downloadOutput(filename: string, subfolder: string, type: string): Promise<Blob> {
        const url = this.getOutputUrl(filename, subfolder, type)
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Failed to download output: ${response.statusText}`)
        }

        return response.blob()
    }
}

// Dream generation workflow builder
export function buildDreamWorkflow(dreamDescription: string, options?: {
    is4K?: boolean
    style?: string
    duration?: number
}): ComfyUIWorkflow {
    const width = options?.is4K ? 3840 : 1920
    const height = options?.is4K ? 2160 : 1080
    const frames = Math.min((options?.duration || 10) * 24, 240) // 24fps, max 10 seconds

    // This is a simplified workflow structure
    // In production, this would be a complete ComfyUI workflow JSON
    return {
        prompt: {
            // CLIP Text Encode node
            '1': {
                class_type: 'CLIPTextEncode',
                inputs: {
                    text: `cinematic dreamscape, ${dreamDescription}, ethereal, surreal, atmospheric, volumetric lighting, highly detailed, 8k`,
                    clip: ['4', 0],
                },
            },
            // Negative prompt
            '2': {
                class_type: 'CLIPTextEncode',
                inputs: {
                    text: 'blurry, low quality, distorted, ugly, bad anatomy, watermark, text',
                    clip: ['4', 0],
                },
            },
            // Empty Latent Image
            '3': {
                class_type: 'EmptyLatentImage',
                inputs: {
                    width,
                    height,
                    batch_size: 1,
                },
            },
            // Load Checkpoint
            '4': {
                class_type: 'CheckpointLoaderSimple',
                inputs: {
                    ckpt_name: 'dreamshaper_8.safetensors', // Use DreamShaper model
                },
            },
            // KSampler
            '5': {
                class_type: 'KSampler',
                inputs: {
                    seed: Math.floor(Math.random() * 1000000000),
                    steps: 30,
                    cfg: 7.5,
                    sampler_name: 'dpmpp_2m',
                    scheduler: 'karras',
                    denoise: 1,
                    model: ['4', 0],
                    positive: ['1', 0],
                    negative: ['2', 0],
                    latent_image: ['3', 0],
                },
            },
            // VAE Decode
            '6': {
                class_type: 'VAEDecode',
                inputs: {
                    samples: ['5', 0],
                    vae: ['4', 2],
                },
            },
            // Save Image
            '7': {
                class_type: 'SaveImage',
                inputs: {
                    filename_prefix: 'dream',
                    images: ['6', 0],
                },
            },
            // AnimateDiff for video (if AnimateDiff extension is installed)
            '8': {
                class_type: 'AnimateDiffLoaderWithContext',
                inputs: {
                    model_name: 'animatediff_lightning_8step.safetensors',
                    beta_schedule: 'lcm >> sqrt_linear',
                    motion_scale: 1.0,
                    apply_v2_models_properly: true,
                    model: ['4', 0],
                    context_options: null,
                },
            },
            // Additional nodes for video generation would go here...
        },
    }
}

// Build workflow for 3D scene generation
export function build3DSceneWorkflow(dreamDescription: string): ComfyUIWorkflow {
    // This would use a 3D generation model like Point-E, Shap-E, or TripoSR
    return {
        prompt: {
            '1': {
                class_type: 'TripoSRModelLoader',
                inputs: {
                    model: 'TripoSR',
                },
            },
            '2': {
                class_type: 'TripoSRSampler',
                inputs: {
                    text: dreamDescription,
                    seed: Math.floor(Math.random() * 1000000000),
                    model: ['1', 0],
                },
            },
            '3': {
                class_type: 'SaveGLTF',
                inputs: {
                    filename_prefix: 'dream_scene',
                    mesh: ['2', 0],
                },
            },
        },
    }
}

// Export singleton instance
export const comfyUI = new ComfyUIService()

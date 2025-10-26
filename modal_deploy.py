"""
Modal.com ile Llama Model Deployment
Sadece kullanıldığında ödeme yaparsınız!
"""

import modal

# Modal app oluştur
app = modal.App("frc-llama-assistant")

# GPU image tanımla
image = modal.Image.debian_slim().pip_install(
    "vllm",
    "torch",
    "transformers",
)

# Model volume
volume = modal.Volume.from_name("frc-llama-model", create_if_missing=True)

@app.function(
    image=image,
    gpu="A10G",  # veya "T4", "A100" 
    volumes={"/model": volume},
    timeout=600,
)
@modal.web_endpoint(method="POST")
def generate(data: dict):
    """
    AI model inference endpoint
    """
    from vllm import LLM, SamplingParams
    
    # Model yükle (ilk çalıştırmada)
    llm = LLM(
        model="/model/your-finetuned-model",  # veya "meta-llama/Llama-3.1-8B"
        tensor_parallel_size=1,
    )
    
    # Sampling parametreleri
    sampling_params = SamplingParams(
        temperature=0.7,
        top_p=0.9,
        max_tokens=2000,
    )
    
    # Generate
    prompt = data.get("prompt", "")
    outputs = llm.generate([prompt], sampling_params)
    
    return {
        "response": outputs[0].outputs[0].text,
        "model": "frc-llama-assistant"
    }

@app.local_entrypoint()
def main():
    """
    Test the endpoint locally
    """
    result = generate.remote({
        "prompt": "FRC robotunda motor kontrolü nasıl yapılır?"
    })
    print(result)

from django.http import StreamingHttpResponse
from rest_framework.decorators import api_view
import requests, json

LM_URL = "http://localhost:1234/v1/chat/completions"

def stream_llm(prompt):
    r = requests.post(LM_URL, json={
        "model": "mistral",
        "messages": [{"role": "user","content": prompt}],
        "stream": True
    }, stream=True)

    for line in r.iter_lines():
        if line:
            data = line.decode()
            yield data

@api_view(['POST'])
def ask_stream(request):
    q = request.data.get("question")

    def gen():
        for c in stream_llm(q):
            yield c

    return StreamingHttpResponse(gen(), content_type="text/plain")

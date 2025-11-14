import openai
from openai import OpenAI

client = OpenAI(api_key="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")

def chat_with_gpt(prompt):
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip()

if __name__ == "__main__":
    while True:
        user_input = input("you: ")
        if user_input.lower() in ["quit", "exit", "bye"]:
            break
        response = chat_with_gpt(user_input)
        print("chatbot:", response)

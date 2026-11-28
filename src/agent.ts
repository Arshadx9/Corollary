import OpenAI from "openai";

const client = new OpenAI()


const response =await client.chat.completions.create({
    model:"gpt-4o-mini",
    messages: [{role:"user" , content:"hello"}]
})

console.log(response.choices[0]?.message.content);
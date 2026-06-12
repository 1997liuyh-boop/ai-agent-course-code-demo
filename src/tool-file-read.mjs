import { ChatOpenAI } from '@langchain/openai';
import  dotenv from 'dotenv';

dotenv.config();

const model = new ChatOpenAI({ 
    modelName: process.env.MODEL_NAME ||"mimo-v2.5-pro",
    apiKey:  process.env.OPENAI_API_KEY ,
    temperature: 0,
    configuration: {
        baseURL: process.env.BASE_URL,
    },
});

const response = await model.invoke("介绍下自己");
console.log(response.content);
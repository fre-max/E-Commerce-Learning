import { createGroq } from '@ai-sdk/groq';
import { streamText } from 'ai';
import { Prompts } from './_Constant/Constant';

const groq = createGroq({
    apiKey: process.env.Groq_API_Key,
});

export const maxDuration = 30;

export async function POST(req: Request) {
    const { candidateProfile, title, company, description, rawText, currentSkills, role, profession, strengths, currentBio, request_type, templates } = await req.json();

    if (!request_type) {
        return new Response(JSON.stringify({ error: "Request type is required" }), {
            status: 400,
        });
    }

    let prompt: string = "";
    if (request_type === "Bio_Generation") {
        prompt = Prompts.Bio_prompt(profession, strengths, currentBio);
    } else if (request_type === "Skill_Suggestion") {
        // const { currentSkills } = await req.json(); // Need to ensure we parse this
        prompt = Prompts.Skill_Suggest_prompt(profession, currentSkills);
    } else if (request_type === "Experience_Reformulation") {
        // const { role, rawText } = await req.json();
        prompt = Prompts.Experience_Rewrite_prompt(role, rawText);
    } else if (request_type === "Interview_Preparation") {
        prompt = Prompts.Interview_Prep_prompt(title, company, description);
    } else if (request_type === "Job_Matching") {
        prompt = Prompts.Matching_Prompt(title, description, candidateProfile);
    } else if (request_type === "Template_Scoring") {
        prompt = Prompts.Template_Scoring_prompt(candidateProfile, templates);
    }

    if (prompt !== "") {
        try {
            if (request_type === "Template_Scoring") {
                // Pour le scoring, on ne veut pas de streaming pour pouvoir parser le JSON proprement côté client facilement
                // Mais streamText est utilisé ici. On va garder la cohérence ou utiliser generateText ?
                // Si on utilise streamText, le client devra accumuler la réponse.
                const result = await streamText({
                    model: groq('llama-3.1-8b-instant'),
                    prompt: prompt,
                });
                return result.toTextStreamResponse();
            }

            const result = await streamText({
                model: groq('llama-3.1-8b-instant'),
                prompt: prompt,
            });

            return result.toTextStreamResponse();
        } catch (error) {
            console.error("AI Generation Error:", error);
            return new Response(JSON.stringify({ error: "Generation failed" }), {
                status: 500,
            });
        }
    }
}


import { GoogleGenAI } from "@google/genai";
import { FileContent, GenerationConfig } from "../types";

export const generateReadme = async (
  files: FileContent[],
  config: GenerationConfig
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const filesString = files
    .map(f => `FILE: ${f.path}\nCONTENT:\n${f.content}\n---`)
    .join('\n');

  const systemPrompt = `You are an elite Technical Documentation Specialist. 
Analyze the provided codebase and generate a high-end README.md.

DOCUMENT STRUCTURE REQUIREMENTS:
1. HEADER: Project Name (H1), one-line punchy description, and a grid of professional Badges (Shields.io style) if badges are enabled.
2. TABLE OF CONTENTS: Mandatory section with anchor links to all sections.
3. OVERVIEW: A clear "What is this?" section explaining the project's purpose.
4. KEY FEATURES: Use bullet points with bold headers (e.g., * **Feature Name**: Description).
5. TECH STACK: Grouped clearly (e.g., Frontend, Backend, Tools, Deployment).
6. GETTING STARTED:
   - Prerequisites (specific versions of node, python, etc. if detected).
   - Installation (step-by-step commands in code blocks).
   - Environment Setup (.env examples if applicable).
7. USAGE: Practical examples derived from actual code logic, including command line examples or code snippets.
8. PROJECT STRUCTURE: A visual tree representation or explanation of core directories.
9. CONTRIBUTING: Professional guidelines.
10. LICENSE: Proper section if enabled.

STYLE GUIDELINES:
- Style: ${config.style}
- Project Name: ${config.projectName || 'Auto-detected from file content or package.json'}
- Badges: ${config.includeBadges ? 'Required (use Shields.io flat-square style)' : 'Omit'}
- License: ${config.includeLicense ? 'Required' : 'Omit'}

TECHNICAL ACCURACY:
- Identify exact frameworks and tools from imports and package files.
- Use correct terminology for the stack.
- Output ONLY the raw Markdown. No conversational filler. Ensure clean, consistent spacing (one blank line between paragraphs and sections).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { text: `CODEBASE ARCHITECTURE:\n\n${filesString}` },
          { text: `CONFIG:\n${JSON.stringify(config)}` }
        ]
      },
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2, // Lower temperature for more deterministic, structured documentation
      },
    });

    return response.text || "Failed to generate README content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze codebase. Ensure files are not too large and API key is valid.");
  }
};

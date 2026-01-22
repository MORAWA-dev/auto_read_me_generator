
import { FileContent } from '../types';

export interface ProjectTemplate {
  id: string;
  name: string;
  icon: string;
  projectName: string;
  files: FileContent[];
}

export const TEMPLATES: ProjectTemplate[] = [
  {
    id: 'react',
    name: 'React (Vite)',
    icon: '⚛️',
    projectName: 'EcoTrack Dashboard',
    files: [
      {
        name: 'package.json',
        path: 'package.json',
        content: `{
  "name": "ecotrack-dashboard",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.294.0",
    "recharts": "^2.10.3",
    "framer-motion": "^10.16.5"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "typescript": "^5.2.2",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.5"
  }
}`
      },
      {
        name: 'App.tsx',
        path: 'src/App.tsx',
        content: `import React from 'react';
import { Leaf, BarChart3, Wind } from 'lucide-react';

export default function App() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-2 mb-8">
        <Leaf className="text-green-500" />
        <h1 className="text-2xl font-bold">EcoTrack</h1>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-zinc-200">
          <h2 className="font-semibold mb-2">Solar Output</h2>
          <p className="text-3xl font-bold text-orange-500">12.4 kWh</p>
        </div>
      </div>
    </div>
  );
}`
      }
    ]
  },
  {
    id: 'node',
    name: 'Node/Express',
    icon: '🚀',
    projectName: 'Secure API Gateway',
    files: [
      {
        name: 'package.json',
        path: 'package.json',
        content: `{
  "name": "secure-api-gateway",
  "version": "1.0.0",
  "description": "API Gateway with JWT authentication and rate limiting",
  "main": "dist/index.js",
  "dependencies": {
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "helmet": "^7.1.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}`
      },
      {
        name: 'server.ts',
        path: 'src/server.ts',
        content: `import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { authMiddleware } from './middleware/auth';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.send('OK'));
app.use('/api/v1', authMiddleware, (req, res) => {
  res.json({ message: "Welcome to the secure zone" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));`
      }
    ]
  },
  {
    id: 'python',
    name: 'FastAPI',
    icon: '🐍',
    projectName: 'ML Model Service',
    files: [
      {
        name: 'main.py',
        path: 'main.py',
        content: `from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="ML Prediction Service")

class PredictionInput(BaseModel):
    features: list[float]

@app.post("/predict")
async def predict(data: PredictionInput):
    # Mock prediction logic
    return {"prediction": sum(data.features) / len(data.features)}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)`
      },
      {
        name: 'requirements.txt',
        path: 'requirements.txt',
        content: `fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.1
numpy==1.26.2`
      }
    ]
  }
];

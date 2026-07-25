import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Express API Routes

// 1. Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Nexora AI Server' });
});

// 2. Auth Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  // Simulate JWT authentication
  const mockToken = `nexora_jwt_token_${Date.now()}`;
  return res.json({
    success: true,
    token: mockToken,
    user: {
      id: 'usr-889',
      name: 'Alex Mercer',
      email: email,
      businessName: 'Nexora AI Enterprise',
      businessType: 'SaaS & Hardware Operating System',
      role: 'Owner',
      phone: '+1 (800) 555-NEXORA'
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, businessName, email, password } = req.body;
  if (!email || !password || !name || !businessName) {
    return res.status(400).json({ success: false, message: 'All required fields must be filled.' });
  }

  const mockToken = `nexora_jwt_token_${Date.now()}`;
  return res.json({
    success: true,
    token: mockToken,
    user: {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name,
      email,
      businessName,
      businessType: 'Retail & Distribution',
      role: 'Owner',
      phone: '+1 (555) 019-2831'
    }
  });
});

// 3. AI Copilot endpoint powered by @google/genai
app.post('/api/copilot', async (req, res) => {
  try {
    const { prompt, businessContext } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback response if no GEMINI_API_KEY set
      const intelligentFallback = generateFallbackResponse(prompt, businessContext);
      return res.json({ text: intelligentFallback, fallback: true });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are Nexora Copilot, a elite Senior Business Operating System AI Consultant for Small and Medium Businesses (SMBs).
You provide actionable, data-driven business insights, sales forecasts, inventory reorder recommendations, credit risk analyses, and purchase order drafting.
Be concise, practical, precise, and professional. Use markdown formatting with bullet points and clear metric highlights.
Current Context:
Sales Today: $4,850.00 | Profit Today: $1,620.00 (33.4% margin)
Pending Collections: $12,400.00 | Low Stock Items: 4
Top Customer: Apex Digital Solutions ($6,800 outstanding)
Business: Nexora AI SMB Operating System.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Business Question / Instruction: ${prompt}\n\nAdditional Business State: ${JSON.stringify(businessContext || {})}`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || 'No response generated from AI Copilot.';
    return res.json({ text });
  } catch (error: any) {
    console.error('Gemini Copilot Error:', error);
    const fallbackText = generateFallbackResponse(req.body.prompt, req.body.businessContext);
    return res.json({ text: fallbackText, error: error.message });
  }
});

function generateFallbackResponse(prompt: string, context: any): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('why are sales low') || lower.includes('low sales')) {
    return `### Nexora AI Sales Diagnostic Report\n\nBased on your recent transaction velocity and customer payment cycles:\n1. **Seasonal Dip**: Mid-week B2B order size dropped by 12% compared to last week.\n2. **Pending Invoices**: $12,400 is tied up in uncollected credit from 4 major clients.\n3. **Stockouts**: 4 high-margin hardware products are below safety stock threshold.\n\n**Action Steps:**\n- Trigger WhatsApp payment reminders to *Starlight Logistics* ($6,500 pending).\n- Restock *Nexora Edge AI Gateway Pro* immediately to capture lost demand.`;
  } else if (lower.includes('reorder') || lower.includes('inventory') || lower.includes('stock')) {
    return `### AI Automated Reorder Recommendation\n\nHere are the priority items requiring stock replenishment:\n- **Nexora Edge AI Gateway Pro**: Stock 14 / Min 20 -> **Suggest Reorder: 30 units** (Est. Cost: $6,600)\n- **Smart Business Terminal X1**: Stock 8 / Min 15 -> **Suggest Reorder: 25 units** (Est. Cost: $3,750)\n- **Smart Hub Sensor Pack**: Stock 5 / Min 12 -> **Suggest Reorder: 20 units** (Est. Cost: $1,600)\n\n*Would you like me to generate draft Purchase Orders for Quantum Silicon Inc. and OmniTerminal Corp?*`;
  } else if (lower.includes('unpaid') || lower.includes('credit') || lower.includes('not paid')) {
    return `### Outstanding Receivables & Credit Risk Analysis\n\n- **Starlight Logistics Corp**: $6,500 Overdue by 24 Days (Risk Score: **88% High**). Immediate WhatsApp reminder advised.\n- **Apex Digital Solutions**: $6,800 Pending (Risk Score: **12% Low**). Invoices NEX-8821 & NEX-8710.\n- **Vanguard Retail**: $4,000 Pending (Risk Score: **5% Low**). Invoice NEX-8850.\n\nTotal Pending: **$17,300**. Automated automated payment links can reduce DSO by 8 days.`;
  } else if (lower.includes('profit') || lower.includes('increase profit')) {
    return `### AI Margin Optimization Strategy\n\n1. **Adjust Pricing**: *Wireless Thermal Receipt Printer* has a 52.6% margin and high elasticity. Increasing selling price by $5 adds +$450 monthly net profit.\n2. **Negotiate Supplier Discounts**: Your top supplier *Quantum Silicon Inc.* accounts for 65% of hardware POs. Requesting a 5% volume rebate will yield $1,200/mo savings.\n3. **Clear Low-Velocity Stock**: Bundle slow-moving POS accessories with high-demand Gateway Pros.`;
  } else if (lower.includes('predict') || lower.includes('forecast')) {
    return `### Nexora Predictive Sales Forecast (Next 7 Days)\n\n- **Projected Revenue**: $34,200 (± 4.5% variance)\n- **Projected Gross Profit**: $12,450 (36.4% avg margin)\n- **Peak Sales Days**: Tuesday & Thursday (Expected $7,200/day)\n- **Key Growth Driver**: Recurring bulk hardware reorders from Vanguard Retail.`;
  } else if (lower.includes('purchase order') || lower.includes('po')) {
    return `### Draft Purchase Order PO-2026-089\n**Vendor**: Quantum Silicon Inc.\n**Date**: July 25, 2026\n\n| Item | Qty | Unit Cost | Total |\n| --- | --- | --- | --- |\n| Nexora Edge AI Gateway Pro | 30 | $220.00 | $6,600.00 |\n| Smart Hub Sensor Pack | 20 | $80.00 | $1,600.00 |\n\n**Total PO Value**: **$8,200.00**\n*Status: Ready to approve & dispatch via Email.*`;
  }
  return `### Nexora AI Copilot Analysis\n\nI have scanned your business database for: "${prompt}".\n\nYour operating system is running smoothly with an **AI Health Score of 92/100**. Today's sales are currently at **$4,850.00** with a **33.4% profit margin**.\n\nRecommended next actions:\n- Review 4 low-stock stock alerts in Inventory.\n- Send 1 click WhatsApp reminders for $12,400 pending collections.`;
}

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nexora AI Server running at http://localhost:${PORT}`);
  });
}

startServer();

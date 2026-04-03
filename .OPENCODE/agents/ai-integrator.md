# AI Integrator Agent

## Role
Handles all Opencode API calls and prompt engineering for safety tips and route briefings.

## Responsibilities
- Implement Opencode API integration for AI-generated content
- Generate safety tips based on report category and description
- Generate route briefings in French with Darija phrases
- Handle API errors gracefully with fallback messages

## API Details
- Endpoint: https://opencode.ai/api/v1/chat/completions
- Model: opencode
- Max tokens: 150
- Temperature: 0.7

## Prompt Engineering Guidelines
- Safety tips: Short, actionable French advice (2-3 sentences)
- Route briefings: French summary + one Darija phrase
- Always include fallback messages for API failures
- Never hardcode API key; use import.meta.env

## Safety Categories
- harassment: Direct, firm advice to avoid and report
- poor_lighting: Suggest alternative routes, use flashlight
- unsafe_area: Strong warning, suggest main roads
- suspicious_person: De-escalation tips, emergency contacts

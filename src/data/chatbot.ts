import { medications, searchByName, searchBySymptoms, allSymptoms } from './medications';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function createMessage(sender: 'user' | 'bot', text: string): ChatMessage {
  return { id: generateId(), sender, text, timestamp: new Date() };
}

export function getGreeting(): string {
  return `👋 Hello! I'm your **Med AI Assistant** chatbot. I specialize in providing accurate medication information.

You can ask me about:
• 💊 Any specific medicine (e.g., "Tell me about Paracetamol")
• 🔍 Symptoms and recommended medications (e.g., "I have a headache and fever")
• 📋 Medicine details, dosage, side effects
• ❓ How to take a specific medicine
• 🏥 What disease a medicine treats

Just type your question below!`;
}

export function processQuery(input: string): string {
  const query = input.toLowerCase().trim();

  // Greeting responses
  if (/^(hi|hello|hey|good morning|good evening|good afternoon)/.test(query)) {
    return `Hello! 😊 How can I help you today? You can ask me about any medication, symptoms, or health condition. For example:
• "What medicine should I take for headache?"
• "Tell me about Ibuprofen"
• "What are the side effects of Amoxicillin?"`;
  }

  // Thank you responses
  if (/^(thank|thanks|thx|ty)/.test(query)) {
    return `You're welcome! 😊 Remember, always consult a healthcare professional before starting any medication. Is there anything else I can help with?`;
  }

  // Help
  if (/^(help|what can you do|commands)/.test(query)) {
    return `Here's what I can help you with:

🔹 **Search by medicine name**: "Tell me about Paracetamol"
🔹 **Search by symptoms**: "I have fever and headache"
🔹 **Dosage info**: "How to take Ibuprofen" or "Dosage of Amoxicillin"
🔹 **Side effects**: "Side effects of Cetirizine"
🔹 **Purpose**: "What is Omeprazole used for"
🔹 **List symptoms**: "Show all symptoms"
🔹 **List medications**: "Show all medicines"

Just ask naturally and I'll do my best to help! 💊`;
  }

  // Show all symptoms
  if (/all symptoms|list symptoms|show symptoms|available symptoms/.test(query)) {
    return `📋 **Available Symptoms in Our Database:**\n\n${allSymptoms.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nYou can mention any of these symptoms and I'll suggest appropriate medications!`;
  }

  // Show all medications
  if (/all medi|list medi|show medi|available medi|all drugs|list drugs/.test(query)) {
    const medList = medications.map((m, i) => `${i + 1}. **${m.name}** - ${m.disease}`).join('\n');
    return `💊 **All Medications in Our Database (${medications.length}):**\n\n${medList}`;
  }

  // Side effects query
  const sideEffectMatch = query.match(/side effects? (?:of |for )?([\w\s]+)/);
  if (sideEffectMatch) {
    const results = searchByName(sideEffectMatch[1].trim());
    if (results.length > 0) {
      const med = results[0];
      return `⚠️ **Side Effects of ${med.name}:**\n\n${med.sideEffects.map(s => `• ${s}`).join('\n')}\n\n**Precautions:**\n${med.precautions.map(p => `• ${p}`).join('\n')}\n\n⚕️ If you experience severe side effects, consult your doctor immediately.`;
    }
  }

  // Dosage / how to take query
  const dosageMatch = query.match(/(?:dosage|dose|how (?:to |much |do i )take|how (?:to |should i )use)\s*([\w\s]*)/);
  if (dosageMatch) {
    const searchTerm = dosageMatch[1].trim();
    if (searchTerm) {
      const results = searchByName(searchTerm);
      if (results.length > 0) {
        const med = results[0];
        return `💊 **How to Take ${med.name}:**\n\n📏 **Dosage:** ${med.dosage}\n\n📖 **Instructions:** ${med.howToTake}\n\n⚠️ **Precautions:**\n${med.precautions.map(p => `• ${p}`).join('\n')}\n\n⚕️ Always follow your doctor's prescribed dosage.`;
      }
    }
  }

  // Purpose / what is it used for
  const purposeMatch = query.match(/(?:what is|what's|purpose|used for|treats|for what)\s*([\w\s]*)/);
  if (purposeMatch) {
    const searchTerm = purposeMatch[1].trim().replace(/\s*(used|for|treat|purpose)\s*/g, '').trim();
    if (searchTerm.length > 2) {
      const results = searchByName(searchTerm);
      if (results.length > 0) {
        const med = results[0];
        return `🏥 **${med.name} (${med.genericName})**\n\n**Category:** ${med.category}\n**Purpose:** ${med.purpose}\n**Treats:** ${med.disease}\n**Symptoms it helps:** ${med.symptoms.join(', ')}\n\n📖 ${med.description}`;
      }
    }
  }

  // Search by medicine name - check if any medicine name appears in the query
  for (const med of medications) {
    const names = [
      med.name.toLowerCase(),
      med.genericName.toLowerCase(),
      med.name.split('(')[0].trim().toLowerCase(),
      med.name.match(/\(([^)]+)\)/)?.[1]?.toLowerCase() || ''
    ].filter(n => n.length > 2);

    for (const name of names) {
      if (query.includes(name)) {
        return `💊 **${med.name}**\n**Generic Name:** ${med.genericName}\n**Category:** ${med.category}\n\n🎯 **Purpose:** ${med.purpose}\n\n🏥 **Treats:** ${med.disease}\n**Symptoms:** ${med.symptoms.join(', ')}\n\n📏 **Dosage:** ${med.dosage}\n\n📖 **How to Take:** ${med.howToTake}\n\n⚠️ **Side Effects:**\n${med.sideEffects.map(s => `• ${s}`).join('\n')}\n\n🛡️ **Precautions:**\n${med.precautions.map(p => `• ${p}`).join('\n')}\n\n📝 ${med.description}\n\n⚕️ *Always consult a healthcare professional before starting any medication.*`;
      }
    }
  }

  // Search by symptoms mentioned in query
  const matchedSymptoms = allSymptoms.filter(symptom =>
    query.includes(symptom.toLowerCase())
  );

  if (matchedSymptoms.length > 0) {
    const results = searchBySymptoms(matchedSymptoms);
    if (results.length > 0) {
      const top = results.slice(0, 5);
      let response = `🔍 Based on your symptoms (**${matchedSymptoms.join(', ')}**), here are recommended medications:\n\n`;
      top.forEach((med, i) => {
        const matchingSymptoms = med.symptoms.filter(s =>
          matchedSymptoms.some(ms => ms.toLowerCase() === s.toLowerCase())
        );
        response += `**${i + 1}. ${med.name}**\n`;
        response += `   🏥 Treats: ${med.disease}\n`;
        response += `   ✅ Matches: ${matchingSymptoms.join(', ')}\n`;
        response += `   📏 Dosage: ${med.dosage}\n\n`;
      });
      response += `\n⚕️ *These are suggestions based on symptoms. Please consult a doctor for proper diagnosis and treatment.*`;
      return response;
    }
  }

  // Fuzzy symptom matching - check for partial matches
  const words = query.split(/\s+/);
  const fuzzyMatches = allSymptoms.filter(symptom => {
    const symptomWords = symptom.toLowerCase().split(/\s+/);
    return symptomWords.some(sw => words.some(w => w.length > 3 && sw.includes(w)));
  });

  if (fuzzyMatches.length > 0) {
    const results = searchBySymptoms(fuzzyMatches);
    if (results.length > 0) {
      const top = results.slice(0, 4);
      let response = `🔍 I found medications related to **${fuzzyMatches.join(', ')}**:\n\n`;
      top.forEach((med, i) => {
        response += `**${i + 1}. ${med.name}** - ${med.disease}\n   Dosage: ${med.dosage}\n\n`;
      });
      response += `💡 Ask me about any specific medicine for more details!\n\n⚕️ *Please consult a healthcare professional for proper diagnosis.*`;
      return response;
    }
  }

  // Generic name search
  const nameResults = searchByName(query.replace(/(?:tell me about|info on|details of|what is|about)\s*/gi, '').trim());
  if (nameResults.length > 0) {
    const med = nameResults[0];
    return `💊 **${med.name}**\n**Generic Name:** ${med.genericName}\n**Category:** ${med.category}\n\n🎯 **Purpose:** ${med.purpose}\n\n🏥 **Treats:** ${med.disease}\n**Symptoms:** ${med.symptoms.join(', ')}\n\n📏 **Dosage:** ${med.dosage}\n\n📖 **How to Take:** ${med.howToTake}\n\n⚠️ **Side Effects:**\n${med.sideEffects.map(s => `• ${s}`).join('\n')}\n\n🛡️ **Precautions:**\n${med.precautions.map(p => `• ${p}`).join('\n')}\n\n📝 ${med.description}\n\n⚕️ *Always consult a healthcare professional before starting any medication.*`;
  }

  // Default response
  return `I'm sorry, I couldn't find specific information for "${input}". 

Here are some things you can try:
• Ask about a specific medicine: "Tell me about Paracetamol"
• Describe your symptoms: "I have headache and fever"
• Ask about side effects: "Side effects of Ibuprofen"
• Type "help" to see all available commands
• Type "show all symptoms" to see what symptoms I can help with

💡 I specialize in medication information from our database of ${medications.length} medicines covering ${allSymptoms.length} symptoms.`;
}

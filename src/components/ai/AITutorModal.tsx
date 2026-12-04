import React, { useState } from 'react';
import { ChevronLeft, ImagePlus, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AssetIcon } from '../ui/AssetIcon';

interface ChatMsg {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  imageUrl?: string;
}

function generateGuidedTutorReply(query: string, lang: 'en' | 'hi', board: string, cls: number): string {
  const q = query.toLowerCase();
  if (q.includes('ohm') || q.includes('current') || q.includes('voltage') || q.includes('ओम') || q.includes('धारा')) {
    return lang === 'hi'
      ? `चलो साथ समझते हैं। पाइप में पानी का दबाव बढ़ाएँ तो बहाव का क्या होगा?\nदबाव = Voltage (V) और बहाव = Current (I)। अब बताओ, V दोगुना हो तो I क्या होगा? (${board} कक्षा ${cls})`
      : `Let’s understand together (${board} Class ${cls})! If water pressure increases in a pipe, what happens to the flow? Pressure = Voltage (V), Flow = Current (I). What happens to I if V doubles?`;
  }
  if (q.includes('ph') || q.includes('acid') || q.includes('अम्ल')) {
    return lang === 'hi'
      ? `pH स्केल 0–14 तक होता है। जल मिलाने पर अम्ल की H⁺ सांद्रता कम होती है—अब सोचिए pH 7 की ओर बढ़ेगा या घटेगा?`
      : `The pH scale runs 0–14. Adding water reduces H⁺ ion concentration—does pH move closer to 7? Try testing in Virtual Lab!`;
  }
  return lang === 'hi'
    ? `बहुत बढ़िया प्रश्न (${board} कक्षा ${cls})! पहले दी गई राशियाँ लिखें और बताएं कौन-सा सूत्र लगेगा — मैं हर चरण में मदद करूँगा।`
    : `Great question (${board} Class ${cls})! First list the known values and tell me which formula connects them—I’ll guide you step-by-step.`;
}

export const AITutorModal: React.FC = () => {
  const { showAITutor, setShowAITutor, profile, setLanguage, awardXP, setActiveTab } = useApp();
  const lang = profile.language;

  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome-ai',
      sender: 'ai',
      text:
        lang === 'hi'
          ? `चलो साथ समझते हैं। पाइप में पानी का दबाव बढ़ाएँ तो बहाव का क्या होगा? अपना doubt हिंदी या English में पूछें!`
          : `Hi ${profile.name}! Ask any doubt in Hindi or English, or upload a question image. I’ll guide you step-by-step!`
    }
  ]);

  if (!showAITutor) return null;

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed && !imagePreview) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed || (lang === 'hi' ? 'प्रश्न की फोटो भेजी गई' : 'Uploaded question image'),
      imageUrl: imagePreview || undefined
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setImagePreview(null);
    setLoading(true);
    awardXP(10, 2);

    let replyText = '';
    if (profile.aiApiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
            profile.aiApiKey
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are Arya Learning AI Tutor for ${profile.activeBoard} Class ${profile.classLevel}. Reply in ${
                        lang === 'hi' ? 'Hindi' : 'English'
                      }. Guide the student step-by-step. Question: ${userMsg.text}`
                    }
                  ]
                }
              ]
            })
          }
        );
        const data = await res.json();
        replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } catch {
        replyText = '';
      }
    }

    if (!replyText) {
      replyText = generateGuidedTutorReply(userMsg.text, lang, profile.activeBoard, profile.classLevel);
    }

    setMessages((prev) => [...prev, { id: `a-${Date.now()}`, sender: 'ai', text: replyText }]);
    setLoading(false);
  };

  // P4_05_AI_Tutor exact lavender chat layout
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-md rounded-[36px] bg-[#E5DAF8] shadow-pill overflow-hidden flex flex-col max-h-[88vh] border border-white">
        {/* Header */}
        <div className="px-5 pt-5 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAITutor(false)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold">AI Tutor</h2>
          </div>
          <span className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center">
            <AssetIcon name="globe" className="w-7 h-7 object-contain" />
          </span>
        </div>

        {/* Language Pills */}
        <div className="px-5 pb-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ${
              lang === 'hi' ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
            }`}
          >
            हिंदी
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ${
              lang === 'en' ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
            }`}
          >
            English
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-5 py-2 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-[22px] px-4 py-3 text-xs sm:text-sm whitespace-pre-line shadow-sm ${
                  m.sender === 'user' ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
                }`}
              >
                {m.sender === 'ai' && (
                  <span className="inline-block mr-1.5 align-middle">
                    <AssetIcon name="robot" className="w-4 h-4 object-contain inline" />
                  </span>
                )}
                {m.imageUrl && (
                  <img src={m.imageUrl} alt="Uploaded question" className="mb-2 max-h-36 rounded-xl object-contain" />
                )}
                {m.text}
              </div>
            </div>
          ))}

          {/* Action Chips matching P4_05 */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setInput(lang === 'hi' ? 'Hint दो' : 'Give me a hint')}
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold shadow-sm"
            >
              {lang === 'hi' ? 'Hint दो' : 'Hint'}
            </button>
            <button
              type="button"
              onClick={() => setInput(lang === 'hi' ? 'ओम का नियम practice question दो' : 'Give a practice question')}
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold shadow-sm"
            >
              Practice question
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAITutor(false);
                setActiveTab('lab');
              }}
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold shadow-sm"
            >
              {lang === 'hi' ? 'Lab में देखें' : 'Open in Lab'}
            </button>
          </div>
          {loading && <div className="text-xs font-bold text-[#6E6D7A]">Thinking...</div>}
        </div>

        {/* Input Bar matching P4_05 */}
        <form onSubmit={handleSend} className="p-4 space-y-2">
          {imagePreview && (
            <div className="flex items-center gap-2 rounded-2xl bg-white p-2 text-xs font-bold">
              <img src={imagePreview} alt="Preview" className="h-9 w-9 rounded-lg object-cover" />
              <span className="flex-1">Photo attached</span>
              <button type="button" onClick={() => setImagePreview(null)} className="text-rose-600 px-2">Remove</button>
            </div>
          )}
          <div className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-3 shadow-soft">
            <label className="cursor-pointer h-9 w-9 shrink-0 rounded-full bg-[#F1F2F5] flex items-center justify-center">
              <ImagePlus className="h-4 w-4 text-[#0C0910]" />
              <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
            </label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'hi' ? 'अपना doubt लिखें...' : 'Type your doubt...'}
              className="flex-1 bg-transparent text-xs font-semibold focus:outline-none"
            />
            <button
              type="submit"
              className="h-10 w-10 shrink-0 rounded-full bg-[#0C0910] p-[2.5px] text-white"
              aria-label="Send"
            >
              <span className="h-full w-full rounded-full border-[1.6px] border-white flex items-center justify-center">
                <Send className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

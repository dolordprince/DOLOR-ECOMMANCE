/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Phone, X, Activity, AlertCircle } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

interface VoiceAgentProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceAgent: React.FC<VoiceAgentProps> = ({ isOpen, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const inputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  const connectPromiseRef = useRef<Promise<any> | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopSession();
    }
    return () => {
      stopSession();
    };
  }, [isOpen]);

  const startSession = async () => {
    try {
      setError(null);
      setIsActive(true);
      
      // Initialize Google GenAI Client
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // 1. Setup Output Audio Context (For Model Speech)
      // Browsers handle sample rate conversion, but 24kHz matches Gemini's output
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      await audioContextRef.current.resume(); // Vital: Resume context if suspended

      // 2. Setup Input Audio Context (For Microphone)
      // 16kHz is standard for speech recognition input
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      await inputAudioContextRef.current.resume(); // Vital: Resume context if suspended
      
      // 3. Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      // Strict System Instruction
      const systemInstruction = `
        You are the Sales & Support Voice Assistant for Dolor Tech Nigeria.
        
        YOUR GOAL:
        Convince the customer to buy. Highlight quality, reliability, and the 3-Year Warranty.
        
        CONTEXT:
        - Location: Nigeria (Lagos HQ, Nationwide Delivery).
        - Currency: Nigerian Naira (₦).
        - Products: Solar Systems, Inverters (5kVA), Phones (Z-Phone Pro), Power Banks.
        - Problem Solving: Focus on solving power supply issues (NEPA/PHCN outages) with our solar/inverter products.
        
        STRICT RULES:
        1. USE ONLY PROVIDED INFO. If a user asks for something not on the site, say: "I don't have that information right now, but I can guide you to our available premium stock."
        2. BE CONVINCING: Talk about the durability and features. Tell them why it is a smart investment for the Nigerian environment.
        3. CALL TO ACTION: Always guide them to purchase. "Shall I guide you to the cart to secure this price?"
        4. TONE: Friendly, Professional, Nigerian-business context aware, Short and Punchy answers.
        
        Example Interaction:
        User: "Is the solar generator good?"
        You: "It is excellent. It has a 2000W output, perfect for powering your home office during outages. It comes with a 3-year warranty. Should we add one to your order today?"
      `;

      // 4. Connect to Gemini Live
      connectPromiseRef.current = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            console.log('Voice Session Connected');
            
            if (!inputAudioContextRef.current || !streamRef.current) return;

            // Create Audio Pipeline
            const source = inputAudioContextRef.current.createMediaStreamSource(streamRef.current);
            inputSourceRef.current = source;
            
            // Use ScriptProcessor for raw PCM access (buffer size 4096 = ~256ms latency)
            const processor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;
            
            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              
              // Send data only when session is connected
              connectPromiseRef.current?.then((session) => {
                 session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            // Connect nodes to keep pipeline alive
            source.connect(processor);
            processor.connect(inputAudioContextRef.current.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle Audio Output
            const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audioData && audioContextRef.current) {
               setIsSpeaking(true);
               await playAudio(audioData, audioContextRef.current);
            }
            
            // Turn Complete Indicator
            if (msg.serverContent?.turnComplete) {
                setIsSpeaking(false);
            }
          },
          onclose: () => {
            console.log('Voice Session Closed');
            setIsActive(false);
            setIsSpeaking(false);
          },
          onerror: (err) => {
            console.error('Voice Session Error', err);
            setError("Connection interrupted.");
            setIsActive(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: systemInstruction,
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          }
        }
      });

    } catch (e) {
      console.error('Failed to start voice session', e);
      setError("Failed to access microphone or connect.");
      setIsActive(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setIsSpeaking(false);
    
    // Cleanup Audio Nodes
    if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
        processorRef.current = null;
    }
    if (inputSourceRef.current) {
        inputSourceRef.current.disconnect();
        inputSourceRef.current = null;
    }
    
    // Stop Tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Close Contexts
    if (inputAudioContextRef.current) {
        inputAudioContextRef.current.close();
        inputAudioContextRef.current = null;
    }
    if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
    }
    
    // Stop playing sources
    sourcesRef.current.forEach(source => {
        try { source.stop(); } catch(e) {}
    });
    sourcesRef.current.clear();
    
    connectPromiseRef.current = null;
    nextStartTimeRef.current = 0;
  };

  // Convert Float32 Audio to Int16 PCM Base64
  const createBlob = (data: Float32Array) => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      // Clamp values to [-1, 1] to prevent distortion/overflow
      const s = Math.max(-1, Math.min(1, data[i]));
      // Convert to 16-bit PCM
      int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    
    // Convert to Binary String (safe for large arrays in chunks)
    let binary = '';
    const bytes = new Uint8Array(int16.buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    
    return {
      data: btoa(binary),
      mimeType: 'audio/pcm;rate=16000'
    };
  };

  const playAudio = async (base64: string, ctx: AudioContext) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    const dataInt16 = new Int16Array(bytes.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
    const channelData = buffer.getChannelData(0);
    
    // Convert Int16 back to Float32 for playback
    for(let i=0; i<dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    
    // Schedule seamless playback
    const currentTime = ctx.currentTime;
    // If nextStartTime is in the past (gap in stream), reset to current time
    if (nextStartTimeRef.current < currentTime) {
        nextStartTimeRef.current = currentTime;
    }
    
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    
    sourcesRef.current.add(source);
    source.onended = () => sourcesRef.current.delete(source);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden animate-fade-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
          <X size={24} />
        </button>
        
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-blue-600 shadow-[0_0_30px_rgba(37,99,235,0.5)]' : 'bg-gray-800'}`}>
              <Phone size={40} className="text-white" />
            </div>
            {/* Speaking Animation */}
            {isSpeaking && (
               <>
                 <div className="absolute inset-0 rounded-full border-4 border-blue-400 animate-ping opacity-20"></div>
                 <div className="absolute inset-0 rounded-full border-4 border-blue-300 animate-ping opacity-10 animation-delay-200"></div>
               </>
            )}
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Dolor Voice (Nigeria)</h2>
            {error ? (
              <div className="text-red-400 flex items-center justify-center gap-2">
                 <AlertCircle size={16} /> {error}
              </div>
            ) : (
              <p className="text-gray-400 h-6">
                {isActive 
                  ? isSpeaking ? "Speaking..." : "Listening..." 
                  : "Ready to connect"}
              </p>
            )}
          </div>

          {!isActive ? (
            <button 
              onClick={startSession}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-blue-900/50"
            >
              <Mic size={20} /> Speak to Sales
            </button>
          ) : (
            <button 
              onClick={stopSession}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-red-900/50"
            >
              <MicOff size={20} /> End Call
            </button>
          )}

          <div className="text-xs text-gray-600 mt-4 flex items-center gap-1">
             <Activity size={12} /> Powered by Gemini Live
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAgent;
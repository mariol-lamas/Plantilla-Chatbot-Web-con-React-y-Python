import { useState } from "react"
import {motion, AnimatePresence, time} from 'framer-motion'
import ReactMarkdown from "react-markdown";
import { chatApi } from "../api/posts";
import { FiMessageCircle, FiX } from 'react-icons/fi';

const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [mensajes, setMensajes] = useState([
        { role: 'system', content: 'Hola! ¿En qué puedo ayudarte?', time: getCurrentTime() }])

    const [input, setInput] = useState('')

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = {role: 'user', content: input, time: getCurrentTime()};
        setMensajes(prev => [...prev, userMessage]);
        setInput('');
        try {
            await chatApi.post('/chat',{
                messages: [...mensajes, userMessage]
            }).then(response => {
                const botMessage = {...response.data.mensaje, time: getCurrentTime()};

                setMensajes(prev => [...prev, botMessage]);
            }).catch(error => {
                console.error("Error al enviar el mensaje:", error);
            });
        } catch (error) {
            console.error("Error en la comunicación con el servidor:", error);
        }
    }
    

    return (
        <>
        <div className="fixed bottom-2 right-6 z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-blue-500 hover:bg-blue-400 text-white p-3 rounded-full shadow-lg focus:outline-none"
            >
                {isOpen ? <FiX size={24} /> : <FiMessageCircle size={24} />}
            </button>
        </div>
        <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-20 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-40"
                    >
                        {/* Header */}
                        <div className="bg-blue-500 text-white p-3 font-semibold">
                            Asistente Virtual
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50">
                            {mensajes.map((msg, i) => (
                                <div
                                    key={i}
                                    className={`max-w-xs px-3 py-2 rounded-xl text-sm ${
                                        msg.role === 'user'
                                            ? 'ml-4 bg-orange-500 text-white'
                                            : 'mr-4 bg-gray-200 text-gray-800'
                                    }`}
                                >
                                    <div>
                                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                                    </div>
                                    <div
                                        className={`text-[8px] italic mt-1 ${
                                            msg.role === 'user' ? 'text-white text-right' : 'text-gray-500 text-left'
                                        }`}
                                    >Enviado: {msg.time}</div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-2 border-t border-gray-200 flex items-center bg-white text-gray-700">
                            <input
                                type="text"
                                className="flex-1 p-2 text-sm border border-gray-300 rounded-xl focus:outline-none"
                                placeholder="Escribe tu mensaje..."
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                            />
                            <button
                                onClick={handleSend}
                                className="ml-2 px-3 py-2 text-sm bg-blue-500 text-white rounded-xl hover:bg-blue-400"
                            >
                                Enviar
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default ChatbotWidget
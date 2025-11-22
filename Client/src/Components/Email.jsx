import React, { useState } from 'react';
import axios from 'axios';

const Email = () => {
    const [email, setEmail] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const handleClick = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            alert("Enter an email first.");
            return;
        }

        try {
            setLoading(true);
            setReply("Generating reply...");

            const response = await axios.post(
                "http://localhost:8080/api/email/generate",
                { email }
            );

            // If backend returns raw text
            setReply(response.data);

        } catch (error) {
            console.error("Error:", error);
            setReply("Failed to generate reply. Check backend.");
        } finally {
            setLoading(false);
        }
    };

    return (
       <div className="min-h-screen w-full bg-gradient-to-br from-zinc-800 via-black to-zinc-900 flex flex-col items-center p-10">

    {/* Header */}
    <div className="text-center text-white mt-10">
        <h1 className="font-bold text-4xl drop-shadow-lg">Smart Email Assistant</h1>
        <h3 className="font-medium text-lg opacity-70 mt-1">
            Generate polished replies instantly ✨
        </h3>
    </div>

    {/* Input Section */}
    <form className="mt-10 backdrop-blur-xl bg-white/10 border border-white/20 text-white 
                     w-[80%] max-w-3xl p-7 rounded-3xl shadow-xl flex flex-col gap-5">

        <h1 className="text-2xl font-semibold">Incoming Email</h1>

        <textarea
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="h-48 w-full rounded-xl border border-white/20 bg-white/20 
                       placeholder-white/40 text-white p-4 resize-none outline-none
                       focus:ring-2 focus:ring-blue-400"
            placeholder="Paste incoming email here..."
        ></textarea>

        <button
            onClick={handleClick}
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition 
                       rounded-xl py-3 text-lg font-semibold shadow-lg w-full"
        >
            {loading ? "Generating..." : "Generate Reply"}
        </button>
    </form>

    {/* Generated Reply */}
    <div className="mt-10 backdrop-blur-xl bg-white/10 border border-white/20 text-white 
                    w-[80%] max-w-3xl p-7 rounded-3xl shadow-xl flex flex-col gap-5">

        <h1 className="text-2xl font-semibold">Generated Reply</h1>

        <textarea
            value={reply}
            readOnly
            className="h-48 w-full rounded-xl border border-white/20 bg-white/20
                       text-white p-4 resize-none outline-none placeholder-white/40"
            placeholder="Your AI generated reply will appear here..."
        ></textarea>
    </div>

</div>

    );
};

export default Email;

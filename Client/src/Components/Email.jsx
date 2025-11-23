import React, { useState } from 'react';
import axios from 'axios';
const apiUrl = import.meta.env.VITE_API_URL;
const Email = () => {
    const [email, setEmail] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);
    const [tone, setTone] = useState("professional"); // default tone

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
                `${apiUrl}/api/email/generate`,
                {
                    emailContent: email,
                    tone: tone
                },
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
            setReply(response.data);

        } catch (error) {
            console.error("Error:", error);
            setReply("Failed to generate reply. Check backend.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gray-700 flex flex-col items-center py-16 px-4">

            {/* Header */}
            <div className="text-center text-gray-100 mb-12">
                <h1 className="font-bold text-5xl">Smart Email Assistant</h1>
                <p className="mt-2 text-lg text-gray-100">Generate polished replies instantly ✨</p>
            </div>

            {/* Input Section */}
            <form className="w-full max-w-3xl bg-gray-700 rounded-2xl shadow-lg p-8 flex flex-col gap-6">

                <h2 className="text-2xl font-semibold text-gray-100">Incoming Email</h2>

                <textarea
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className="h-48 w-full rounded-lg border border-gray-300 p-4 text-gray-100 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none scrollbar-thin-dark"
                    placeholder="Paste incoming email here..."
                ></textarea>

                <div className="flex gap-4 items-center h-10">
                    <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="bg-gray-700 border-2 border-gray-100 text-gray-100 font-medium py-3 px-4 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-1/3"
                    >
                        <option value="professional">Professional</option>
                        <option value="casual">Casual</option>
                        <option value="friendly">Friendly</option>
                        <option value="other">Other</option>
                        <option value="professional">Informative</option>
                        <option value="casual">Humorous</option>
                        <option value="friendly">Urgent</option>
                        <option value="other">Thankful</option>
                    </select>

                    <button
                        onClick={handleClick}
                        disabled={loading}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg shadow-md transition"
                    >
                        {loading ? "Generating..." : "Generate Reply"}
                    </button>
                </div>
            </form>

            {/* Generated Reply */}
            <div className="mt-12 w-full max-w-3xl bg-gray-700 rounded-2xl shadow-lg p-8 flex flex-col gap-4">
                <h2 className="text-2xl font-semibold text-gray-100">Generated Reply</h2>
                <textarea
                    value={reply}
                    readOnly
                    className="h-48 w-full rounded-lg border border-gray-300 p-4 text-gray-100 resize-none outline-none bg-gray-700 scrollbar-thin-dark"
                    placeholder="Your AI generated reply will appear here..."
                ></textarea>
            </div>

        </div>
    );
};

export default Email;

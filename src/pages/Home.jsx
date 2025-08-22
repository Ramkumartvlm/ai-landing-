import React from "react";
import axios from "axios";
import { useState } from "react";

const Home = () => {
  const [productIdea, setProductIdea] = useState("");
  const [template, setTemplate] = useState("Ai saus");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenarate = async () => {
    setLoading(true);
    setResult("");

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `Write a clean and responsive landing page for a ${productIdea} using ${template} template.
                    The page should include:
                    -A bold heading
                    -A short subheading
                    -Three features with icons
                    -A section for testimonials
                    -A call to action button
                    Use plain HTML and Tailwind CSS.Return ONLY valid HTML`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer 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`,
          "Content-Type": "application/json",
        },
      }
    );
    setResult(response.data.choices[0].message.content);
    setLoading(false);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(result);  
    alert("Code copied to clipboard!");
    setResult(""); // Clear the result after copying
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 mt-10">
        <h1 className="text-3xl font-bold text-center text-purple-700">
          AI landing Page Genarator
        </h1>

        <input
          type="text"
          placeholder="Enter your product idea (e.g travel, shopping)"
          className="w-full border p-3 border-gray-300 rounded-lg mt-4"
          value={productIdea}
          onChange={(e) => setProductIdea(e.target.value)}
        />

        <select
          className="w-full border p-3 border-gray-300 rounded-lg mt-4"
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
        >
          <option value="">Select a template</option>
          <option value="Ai saus"> Ai saus</option>
          <option value="productivity tool">productivity too</option>
          <option value="Strtup">Strtup</option>
        </select>

        <button
          className="w-full rounded-lg text-white bg-purple-700 hover:bg-purple-900 border mt-3 p-2"
          onClick={handleGenarate}
        >
          {loading ? "Genarating.." : "Genarate Landing Page"}
        </button>

        
       {
            result && (
                <div className="mt-6">
                <h2 className="text-xl font-bold mb-4">Generated HTML:</h2>
                <div className="border p-5 rounded-lg mb-2" dangerouslySetInnerHTML={{
                    __html: result  
                }}/>
             <div className="text-gray-500 text-sm">
                    <h3 className='text-lg font-semibold mb-2'>HTML code!</h3>

                    <button
                    className='bg-gray-700 text-white font-bold py-3 rounded-lg hover:bg-gray-800 px-4
                    ' onClick={copyCode}>
                      {loading ? "Genarating..." : "Copy Code"}          
                    </button>
                </div>
                <pre className="bg-gray-900 mt-2 text-white p-4 rounded-lg overflow-x-auto">
                    {result}
                </pre> 
                
                </div>
            )
       }
      </div>
    </div>
  );
};

export default Home;

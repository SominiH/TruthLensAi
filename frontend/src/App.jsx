import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const examples = [
  "NASA scientists announced the discovery of new organic molecules on Mars during a recent rover mission.",
  "A celebrity claims a secret cure for all illnesses that doctors are hiding from the public.",
  "The government will ban all smartphones next month, according to an unnamed source.",
  "A local startup says it has built a battery that lasts for 10 days on a single charge.",
  "The city council voted to make public transit free for all residents starting next year.",
  "Researchers found a medieval spaceship buried under the desert in an archaeological dig.",
  "A new study claims eating chocolate for breakfast can reduce stress and reverse aging.",
  "The airport announced it will deploy flying taxis on regular routes in six months.",
  "School districts are introducing mandatory coding classes for students as young as five.",
  "A famous actor says they were secretly married to a politician for several years.",
  "Scientists say a plant extract discovered in the jungle can cure diabetes overnight.",
  "The company announced a $1 billion donation to end global hunger by next year.",
  "A drone delivery service claims it can deliver groceries in under 10 minutes anywhere in the city.",
  "The national park service reported a new species of glowing bird discovered in remote forests.",
  "A viral challenge promises participants $10,000 if they can stay offline for one entire week.",
  "Doctors warn a new strain of seasonal flu is spreading more quickly than ever before.",
  "The museum will display a fossil that predates the oldest known human ancestor by millions of years.",
  "A tech CEO claims their brainchip can connect thoughts directly to the internet.",
  "A billionaire is funding a plan to build the world’s first city on the moon.",
  "A recent survey finds that half of all adults believe animals should have voting rights.",
  "The train network announced a new high-speed line that will connect cities in under an hour.",
  "A novel says the world will end due to a solar storm later this week.",
  "The state passed a law banning all plastic bottles within two years.",
  "Scientists say they have developed a spray that makes clothing invisible to the naked eye.",
  "A new restaurant claims you can order meals using only your thoughts.",
  "Police are investigating claims that a ghost has been stealing items from local homes.",
  "The national team qualified for the final match after an unexpected comeback victory.",
  "A winter storm warning is in effect for the entire country with record snowfall expected.",
  "Researchers discovered antibiotic properties in a common kitchen spice.",
  "A school bus company says a robotic driver will replace all human drivers next month.",
  "An influencer announced they are running for political office as an independent candidate.",
  "A small town reported hundreds of birds returning with unusual bright feathers.",
  "The health ministry announced a new vaccine that claims to stop all allergies.",
  "Experts say a secret social media agreement is banning users from sharing protest footage.",
  "A new app promises automatic refunds for every purchase where the price drops later.",
  "City officials reported a sudden increase in solar panel installations across neighborhoods.",
  "A football star says they will retire after one more championship season.",
  "A conservation group found a rare animal previously thought extinct in a protected reserve.",
  "A university research team claims to have built the first working teleportation prototype.",
  "A cruise line announced voyages to Antarctica with luxury accommodations and wildlife tours.",
  "The mayor promised to plant one million trees in urban areas over the next three years.",
  "A popular celebrity diet trend is said to burn fat without any changes to calories.",
  "A ferry service says it will start operating electric ships to reduce pollution.",
  "The government introduced a plan to pay citizens a monthly universal basic income.",
  "A museum is showcasing a newly recovered painting hidden since World War II.",
  "Scientists warned that a rare supernova could be visible from Earth this month.",
  "A new movie is breaking box office records on its opening weekend worldwide.",
  "A famous musician released a surprise album celebrating ancient folklore and myths.",
  "The zoo announced the birth of the world's first genetically edited animal species.",
  "A retailer claims its new smart mirror can select outfits based on your mood.",
  "An airline is offering nonstop flights to a remote tropical island starting next season.",
  "The research team says AI has solved a puzzle that baffled scientists for decades.",
  "A community garden project plans to grow enough food to feed thousands this year.",
  "A renewable energy company promises to power an entire city with solar balloons.",
  "A wildfire alert was issued after sparks from a fireworks festival ignited dry brush nearby.",
  "A new educational series claims it can teach almost any language in 30 days."
];

function App() {
  const [news, setNews] = useState("");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeNews = async () => {
    if (!news.trim()) {
      setStatus("Paste a news item to analyze.");
      return;
    }

    setLoading(true);
    setStatus("Analyzing...");
    setResult("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/analyze", { text: news });
      const analysis = response.data.analysis?.trim() || "No response.";
      setResult(analysis);
      setStatus(analysis === "Real" || analysis === "Fake" ? `Result: ${analysis}` : "Result ready");
    } catch (error) {
      setStatus("Unable to analyze the news.");
      setResult("Error analyzing news");
    } finally {
      setLoading(false);
    }
  };

  const useExample = () => {
    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    setNews(randomExample);
    setStatus("Loaded example news. Press Analyze.");
    setResult("");
  };

  return (
    <div className="app-shell">
      <div className="app-card">
        <div className="app-header">
          <div>
            <h1 className="app-title">TruthLens AI</h1>
            <p className="app-subtitle">
              Paste a news item below and get a clear, direct verdict: Real or Fake.
            </p>
          </div>
        </div>

        <div className="text-block">
          <textarea
            className="news-input"
            placeholder="Paste any news here..."
            value={news}
            onChange={(e) => setNews(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
                e.preventDefault();
                analyzeNews();
              }
            }}
          />

          <div className="action-row">
            <button className="primary-button" onClick={analyzeNews} disabled={loading}>
              {loading ? "Analyzing..." : "Analyze News"}
            </button>
            <button className="secondary-button" onClick={useExample}>
              Try sample news
            </button>
          </div>

          <div className="state-row">
            <span>{status || "Enter news and click Analyze."}</span>
          </div>

          <div className={`result-card ${result ? "" : "empty"}`}>
            {result || "Your analysis result will appear here."}
          </div>

          <div className="note">
            Tip: If the response is not exactly Real or Fake, refresh and try again.
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

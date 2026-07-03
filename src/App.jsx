import "./App.css";
import { useState } from "react";

function App() {

const[formData, setFormData] = useState({
  platform: "",
  followers: "",
  likes: "",
  comments: "",
  shares: "",
  saves: ""
});


const [engagementRate, setEngagementRate] = useState(null);

const handleChange = (event) => {
  const {name,value } = event.target;

  setFormData({
    ...formData, 
    [name]: value});

  };

  
  const calculateEngagement = () => {
  const followers = Number(formData.followers);
  const likes = Number(formData.likes);
  const comments = Number(formData.comments);
  const shares = Number(formData.shares);
  const saves = Number(formData.saves);

  if (followers <=0) {
    alert("Followers must be greater than 0 ");
    return;
  }

  const totalEngagement = 
  likes + comments + shares + saves;
  const rate = 
  (totalEngagement / followers) * 100;

  setEngagementRate(rate.toFixed(2));

   };

  return (
    <div className="app">
    <h1>Social Media Engagement Calculator</h1>
    <p> Calculate engagement rates for social media posts using likes,comments,
    shares,saves and follower count 
    </p> 


    <div className = "card">
           <h2>Enter Post Metrics</h2>

           <input
           name = "platform"
           placeholder = "platform . e.g. Instagram"
           value = {formData.platform}
           onChange = {handleChange}
           /> 
           <input
            name = "followers"
           placeholder = "number of followers"
           value = {formData.followers}
           onChange = {handleChange} />
           
           <input name = "likes"
           placeholder = "Enter the number of Likes"
           value = {formData.likes}
           onChange = {handleChange} />

           <input 
           name= "comments"
           placeholder = "Enter the amount of Comments"
           value = {formData.comments}
           onChange = {handleChange} />

           <input 
           name = "shares"
           placeholder = "Enter amount of shares"
           value = {formData.shares}
           onChange = {handleChange} />

           <input 
           name = "saves"
           placeholder = "Enter the number of Saves"
           value = {formData.saves}
           onChange = {handleChange} />


           <button onClick = {calculateEngagement}>
            Calculate Engagement
            </button>
           <pre>

            {engagementRate && ( <h3> Engagement Rate : {engagementRate}%</h3>)}
            {JSON.stringify(formData, null,2)}
           </pre>
          
  </div>
</div> 
  );
  }


  export default App;

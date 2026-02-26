// --- Text Tools ---
function countWords() {
  const text = document.getElementById("textInput").value.trim();
  const words = text === "" ? 0 : text.split(/\s+/).length;
  document.getElementById("wordCount").innerText = `Word Count: ${words}`;
}

function reverseText() {
  const text = document.getElementById("reverseInput").value;
  document.getElementById("reversedText").innerText = text.split("").reverse().join("");
}

function convertCase() {
  const text = document.getElementById("caseInput").value;
  const type = document.getElementById("caseType").value;
  let result = "";
  if(type === "upper") result = text.toUpperCase();
  if(type === "lower") result = text.toLowerCase();
  if(type === "title") result = text.replace(/\w\S*/g, 
    (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  document.getElementById("caseOutput").innerText = result;
}

function removeSpaces() {
  const text = document.getElementById("spaceInput").value;
  const cleaned = text.replace(/\s+/g, ' ').trim();
  document.getElementById("spaceOutput").innerText = cleaned;
}

// --- Image Tools ---
function imageToBase64() {
  const file = document.getElementById("base64ImageInput").files[0];
  if(!file) return alert("Select an image first");
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById("base64Output").value = e.target.result;
  }
  reader.readAsDataURL(file);
}

// --- Utility Tools ---
function generatePassword() {
  let length = parseInt(document.getElementById("passLength").value) || 12;
  
  // Ensure length is positive and reasonable
  if (length < 4) {
    alert("Password length must be at least 4 characters. Defaulting to 12.");
    length = 12;
  } else if (length > 128) {
    alert("Password length too long. Max is 128. Setting to 128.");
    length = 128;
  }

  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById("passwordOutput").innerText = password;
}

function generateQR() {
  const text = document.getElementById("qrText").value;
  if(!text) return alert("Enter text or URL");
  const qrDiv = document.getElementById("qrOutput");
  qrDiv.innerHTML = "";
  const img = document.createElement("img");
  img.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(text);
  qrDiv.appendChild(img);
}

document.getElementById("colorInput")?.addEventListener("input", function(){
  document.getElementById("colorOutput").innerText = "Selected Color: " + this.value;
});

// --- Code Tools ---
function formatJSON() {
  const input = document.getElementById("jsonInput").value;
  try {
    const parsed = JSON.parse(input);
    document.getElementById("jsonOutput").innerText = JSON.stringify(parsed, null, 2);
  } catch (e) {
    document.getElementById("jsonOutput").innerText = "Invalid JSON!";
  }
}

function minifyCode() {
  const code = document.getElementById("minifyInput").value;
  const minified = code.replace(/\s+/g, ' ').trim();
  document.getElementById("minifyOutput").innerText = minified;
}

function escapeHTML() {
  const html = document.getElementById("htmlInput").value;
  const escaped = html.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
                      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  document.getElementById("htmlOutput").innerText = escaped;
}

function unescapeHTML() {
  const html = document.getElementById("htmlInput").value;
  const unescaped = html.replace(/&amp;/g,"&").replace(/&lt;/g,"<")
                        .replace(/&gt;/g,">").replace(/&quot;/g,'"')
                        .replace(/&#39;/g,"'");
  document.getElementById("htmlOutput").innerText = unescaped;
}

// --- Fun Tools ---
function generateLorem() {
  const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
  document.getElementById("loremOutput").value = lorem;
}

function generateJoke() {
  const jokes = [
    "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "I told my computer I needed a break, and it said 'No problem – I'll go to sleep.'",
    "Why did the math book look sad? Because it had too many problems."
  ];
  const joke = jokes[Math.floor(Math.random() * jokes.length)];
  document.getElementById("jokeOutput").innerText = joke;
}

function numberFact() {
  const num = document.getElementById("numberFactInput").value;
  if(!num) return alert("Enter a number");
  document.getElementById("numberFactOutput").innerText = `Fun fact about ${num}: It's an interesting number!`;
}

function calculateBMI() {
  const weight = parseFloat(document.getElementById("bmiWeight").value);
  const heightCm = parseFloat(document.getElementById("bmiHeight").value);
  if(!weight || !heightCm) return alert("Enter weight and height");
  const heightM = heightCm / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(2);
  let category = "";
  if(bmi < 18.5) category = "Underweight";
  else if(bmi < 25) category = "Normal";
  else if(bmi < 30) category = "Overweight";
  else category = "Obese";
  document.getElementById("bmiOutput").innerText = `BMI: ${bmi} (${category})`;
}
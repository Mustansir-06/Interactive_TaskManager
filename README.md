Task Manager Application

Overview
Ye project HTML, CSS aur Vanilla JavaScript ka use karke banaya gaya hai. Isme user tasks add, edit, complete aur delete kar sakta hai. Project ka main focus DOM Manipulation, Event Handling aur Browser Rendering concepts ko practically implement karna tha.

---

Features
- Add Task
- Edit Task
- Complete Task
- Delete Task
- Search Tasks
- Filter Tasks by Category
- Dark / Light Mode
- Pending & Completed Task Counter
- Clear All Tasks
- Event Bubbling Demo
- Event Capturing Demo
- Browser Rendering Pipeline Visualization

---

Browser Rendering Pipeline

Parsing
Browser sabse pehle HTML file ko read karta hai aur usko parse karta hai. Ye ek line by line process hai.

Tokenization
HTML code ko chote chote tokens me convert kiya jata hai — jaise start tags, end tags, attributes aur text. Yahi tokens DOM banane ke kaam aate hain.

DOM Tree
Tokens se ek tree structure banta hai jise DOM (Document Object Model) kehte hain. Har HTML element is tree me ek node hota hai.

CSSOM Tree
CSS file ko bhi parse karke CSSOM (CSS Object Model) tree create hoti hai. Isme har element ki styling information hoti hai.

Render Tree
DOM Tree aur CSSOM Tree ko combine karke Render Tree banti hai. Sirf visible elements is tree me hote hain — jaise display:none wale elements include nahi hote.

Layout
Browser har element ki exact position aur size calculate karta hai screen par.

Paint
Finally browser pixels paint karta hai screen par — colors, borders, shadows sab is step me aate hain.

---

Event Bubbling
Event sabse pehle target element par trigger hota hai aur phir upar parent elements ki taraf move karta hai.
Example: Child → Parent → Grandparent
addEventListener me teen argument nahi dete ya false dete hain bubbling ke liye.

---

Event Capturing
Event sabse pehle root element se start hota hai aur neeche target element tak jata hai.
Example: Grandparent → Parent → Child
addEventListener me teesra argument true pass karte hain capturing enable karne ke liye.

---

Event Delegation
Har button par alag event listener lagane ke bajay ek hi listener parent container .cards par lagaya gaya hai. Jab bhi koi button click hota hai, event.target se data-action attribute check karke pata chalta hai ki Edit, Done ya Delete click hua.

Faida: Dynamically add hone wale elements par bhi kaam karta hai bina naya listener lagaye.

---

Attributes vs Properties

Attribute: Jo value HTML me likhi hoti hai — yahi getAttribute("value") return karta hai. Ye hamesha original default value hoti hai.

Property: Jo value JavaScript me live hoti hai — yahi input.value return karta hai. Ye user ke type karne par change hoti hai.

Example:
input.value               → current live value jo user ne type ki
input.getAttribute("value") → original value jo HTML me likhi thi

---

DOM Methods Used
- createElement() — naya element banane ke liye
- createTextNode() — text node banane ke liye
- appendChild() — child add karne ke liye end me
- append() — ek ya multiple elements add karne ke liye
- prepend() — element ko start me add karne ke liye
- before() — element se pehle kuch insert karne ke liye
- after() — element ke baad kuch insert karne ke liye
- replaceWith() — element ko replace karne ke liye
- remove() — element ko DOM se hatane ke liye

---

Data Attributes Used
Har task card par ye attributes hote hain:
- data-id → task ka index
- data-status → "pending" ya "completed"
- data-category → "work" ya "personal"

getAttribute(), setAttribute(), removeAttribute(), hasAttribute() aur dataset — ye sab project me use kiye gaye hain.


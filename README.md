📦 Smart Warehouse Slot Allocator
A DSA-based web application that intelligently assigns storage slots in a warehouse using the Breadth-First Search (BFS) algorithm.
This project simulates real-world warehouse logistics where items are placed based on priority, accessibility, and constraints.

🚀 Features
* 📍 Automatic slot allocation using BFS
* ⚖️ Weight-based placement rules
    * Light, Medium, Heavy items
* ⚡ Priority-based optimization
    * High-priority items placed closest to origin
* 📊 Real-time grid visualization (5×5 warehouse)
* 📈 Capacity tracking (25 slots)
* 📝 Activity log for all operations

🧠 DSA Concepts Used
1. Breadth-First Search (BFS)
The core of this project is the BFS algorithm.
🔹 Why BFS?
BFS ensures:
* Shortest distance allocation
* Optimal nearest available slot
* Layer-by-layer exploration
🔹 How it works here:
* Starts from:
    * (0,0) → for high priority items
    * Edges of grid → for normal items
* Explores neighbors in 4 directions:
* Stops at the first valid empty slot

2. Grid Representation
* Warehouse is modeled as a 2D matrix (5×5)

3. Constraints Handling
Heavy Items Rule
* Cannot be placed in top rows (row < 2)
* Simulates real-world weight restrictions
Priority Rule
* High priority → placed closer to entry point (0,0)

4. State Encoding
Each cell stores:
* Weight type
* Priority level
Efficiently encoded using objects:

{ weight, priority }


🏗️ Project Structure

warehouse-app/
│
├── index.html     # UI structure
├── styles.css     # Styling (UI/UX)
├── app.js         # BFS logic + interactions
└── README.md      # Project documentation


⚙️ How to Run the Project
1. Download or clone the project
2. Open index.html in your browser
That's it — no setup required 🎉

🧪 How to Use
1. Enter Item Name
2. Select:
    * Weight (Light / Medium / Heavy)
    * Priority (Low / Medium / High)
3. Click "ALLOCATE SLOT"
4. Watch:
    * Grid update
    * Slot assignment
    * Activity log entry

📸 Example Workflow
Action	Result
Add High Priority Item	Allocated near (0,0)
Add Heavy Item	Placed in lower rows
Fill warehouse	Shows "Warehouse Full"
📊 Algorithm Complexity
Operation	Complexity
BFS Search	O(N × M)
Grid Traversal	O(25)
Overall	O(1) (small fixed grid)
🎯 Real-World Applications
* Warehouse Management Systems
* Logistics & Supply Chain Optimization
* Inventory Storage Automation
* Smart Storage Systems

👨‍💻 Tech Stack
* HTML5
* CSS3
* JavaScript (Vanilla)
* DSA (BFS Algorithm)

🏁 Conclusion
This project demonstrates how Data Structures & Algorithms can solve real-world problems efficiently.
It combines:
* Algorithmic thinking 🧠
* UI/UX design 🎨
* Practical application 📦

# 🎨 Dynamic Profile Card Generator

A simple and interactive web application that allows users to create personalized profile cards by entering their name, bio, and profile image URL.

The application uses Python Flask as the backend to process user data through HTTP POST requests and dynamically displays a formatted profile card on the frontend.

## ✨ Features

- 👤 Enter your name.
- 📝 Add a personal bio.
- 🖼️ Provide a profile image URL.
- ⚡ Generate profile cards dynamically.
- 🔄 Send data using HTTP POST requests.
- 🔗 Connect frontend and backend using JSON.
- 📱 Responsive and modern user interface.
- ✅ Basic input validation.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Dynamic UI interactions |
| Python | Backend programming |
| Flask | Web framework |
| JSON | Data exchange |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
Python-Profile-Card/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/moushminavaladi729-tech/Python-Profile-Card.git
```

### 2. Navigate to the Project Folder

```bash
cd Python-Profile-Card
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open in Browser

Visit:

http://127.0.0.1:5000

## 🔄 How It Works

1. The user enters their name, bio, and image URL.
2. JavaScript collects the entered information.
3. The frontend sends the data to the Flask backend using an HTTP POST request.
4. Flask receives and validates the data.
5. The backend processes the information and returns a JSON response.
6. JavaScript receives the response.
7. A formatted profile card is dynamically displayed on the same page.

## 🔗 API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/generate-profile` | Processes profile details and returns profile data |

### Example JSON Request

```json
{
    "name": "Moushmi",
    "bio": "ECE Student | Python Developer",
    "image": "https://example.com/profile.jpg"
}
```

## 🎯 Project Objective

The main objective of this project is to understand:

- HTTP POST request handling.
- Frontend and backend communication.
- JSON data exchange.
- Python Flask development.
- Backend input validation.
- Dynamic frontend rendering.

## 👩‍💻 Developer

**Moushmi Navaladi**

GitHub: [@moushminavaladi729-tech](https://github.com/moushminavaladi729-tech)

---

⭐ If you like this project, consider giving it a star!
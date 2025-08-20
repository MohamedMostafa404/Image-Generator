# AI Image Generator
This is a simple web application that allows users to generate images from text descriptions. The app leverages the power of the Stable Diffusion 2.1 model from Hugging Face to transform your textual ideas into captivating visuals.


🚀  Features
- **Text-to-Image Generation:** Simply type in a prompt and the application will generate an image based on your description.
- **User-Friendly Interface:** A clean and intuitive UI makes the process of creating images effortless.
- **Image Download:** Users can easily download the generated images.
- **Hugging Face Integration:** The project connects to the Hugging Face Hub to utilize the Stable Diffusion 2.1 model.

🛠️  Prerequisites
To run this project locally, you need to have the following installed:
- Python 3.11
- Uvicorn
- FastAPI (The project structure you've shown appears to be using a FastAPI-like approach with Uvicorn, not Flask)
- Hugging Face Libraries (`diffusers`, `transformers`)
- PyTorch

You can install all the required dependencies by running the following command:

```bash
pip install -r requirements.txt

```
Setup and Running the Application
1-Clone the Repository:

```bash
git clone [https://github.com/MohamedMostafa404/Image-Generator.git](https://github.com/MohamedMostafa404/AI-Image-Generator-.git)

```
2-Navigate to the Project Directory:

```bash
cd Image-Generator-

```
3-Set Up the Environment Variable:

- Create a file named .env in the root of your project.

- Add your Hugging Face access token to this file:

```bash
HUGGINGFACE_TOKEN="YOUR_HUGGINGFACE_TOKEN"

```
-Note: The .env file should not be committed to Git for security reasons.

---

📁 Project Structure

- app.py: The main application file containing the API endpoints.

- models/: This directory houses the model-related code, including the image generation logic.

- static/: Contains static assets like CSS and JavaScript files.

- templates/: Holds the HTML template files.

- requirements.txt: A list of all project dependencies.

---

📄License
This project is open-source and available under the MIT License.
























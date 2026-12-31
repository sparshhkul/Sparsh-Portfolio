<a href="https://spasrshportfolio.netlify.app/"><img src="./assets/data-stream.webp" width="100%" alt="Sparsh Kulshrestha · Python, Data Analytics and Local AI. A teal waterfall of particles flows beside the title. Open the live portfolio."></a>

<p align="center">
  <strong><a href="https://spasrshportfolio.netlify.app/">Explore the live portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://spasrshportfolio.netlify.app/#work">Projects</a>
  &nbsp; · &nbsp; <a href="https://spasrshportfolio.netlify.app/#lab">AI Lab</a>
  &nbsp; · &nbsp; <a href="https://spasrshportfolio.netlify.app/Sparsh-Kulshrestha.pdf">Résumé</a>
</p>

I’m Sparsh, an MCA student and data analysis intern. I build Python apps, study delivery patterns in logistics data, and experiment with how much AI I can run on a laptop with **4 GB of video memory**.

## Selected work

### [PhishGuard AI ↗](https://github.com/sparshhkul/PhishGuard-AI)

**What makes an email look suspicious?** I built a Flask app that turns email text into TF-IDF features and uses logistic regression to classify the message. The app also has separate URL and SMS checks. A flagged message gives the reader a reason to verify the sender before acting.

`Python` · `Flask` · `scikit-learn` · `NLP`

### [Logistics analytics ↗](https://github.com/sparshhkul/Logistics_Analysis)

**How often were deliveries late, and how closely could I predict shipping time?** I studied 180,519 order-item records, then compared delivery outcomes across shipping modes and regions.

| Late delivery rate | Mean absolute error | Clusters explored |
| :---: | :---: | :---: |
| **57.29%** | **0.99 days** | **5** |
| 98,977 of 172,765 eligible records | Linear regression | MiniBatch K-Means |

[Explore the visual analysis](https://github.com/sparshhkul/Logistic_EDA_-_visualization) · [See the prediction and clustering work](https://github.com/sparshhkul/Logistics_data_Predictive_Optimization)

## Local AI Lab

I ran **Qwen2.5-Coder 1.5B** through Ollama and connected it to VS Code with Continue. My first test was a small Python function for checking prime numbers. The useful part came after the model wrote the code.

[Try the demo](https://spasrshportfolio.netlify.app/#lab) with **1**, **2** and **49**. Those inputs check the lower bound, the smallest prime and a perfect square. The demo runs in your browser. My Ollama server stays private.

<details>
<summary><strong>My hardware and model command</strong></summary>

Acer Nitro 5 · Intel Core i5-11400H · 16 GB RAM · NVIDIA GTX 1650 with 4 GB VRAM

With Ollama installed, run the model locally.

```bash
ollama run qwen2.5-coder:1.5b
```

</details>

## Behind the website

The waterfall at the top of this README started as a scene on my homepage. I moved it here to give each section of the site a single visual focus.

| [Home](https://spasrshportfolio.netlify.app/#home) | [AI Lab](https://spasrshportfolio.netlify.app/#lab) | [Behind the code](https://spasrshportfolio.netlify.app/#about) |
| :---: | :---: | :---: |
| [![Green particle helix](https://spasrshportfolio.netlify.app/helix.jpg)](https://spasrshportfolio.netlify.app/#home) | [![Layered blue processor](https://spasrshportfolio.netlify.app/processor.jpg)](https://spasrshportfolio.netlify.app/#lab) | [![Neural map in blue and violet](https://spasrshportfolio.netlify.app/neural.jpg)](https://spasrshportfolio.netlify.app/#about) |
| Code helix | AI processor | Neural map |

The site uses **HTML, CSS, JavaScript and Three.js**. WebGL renders visible scenes, short videos take over if rendering slows down, and visitors who prefer reduced motion see still images.

<details>
<summary><strong>Running the site from the source files</strong></summary>

This repository contains the portfolio overview and banner. To preview the website from a copy of the site files, open the folder containing `index.html` and run the following command.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). The site needs no build step. Hosted contact submissions use FormSubmit and require recipient activation.

</details>

<p align="center">
  <strong>Open to internships and collaborations</strong><br>
  <a href="https://www.linkedin.com/in/sparsh-kulshrestha-95555124a">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:sparshkul25@gmail.com">sparshkul25@gmail.com</a> &nbsp; · &nbsp;
  <a href="https://github.com/sparshhkul">GitHub</a>
</p>

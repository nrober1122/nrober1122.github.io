---
layout: home
permalink: /
title: "Nicholas Rober"
excerpt: "About me"
description: "Nicholas Rober is a postdoctoral researcher at the University of Pennsylvania working on safety for learning- and LLM-enabled robots with a focus on reachability analysis, safety filtering, and red-teaming."
redirect_from: 
  - /about/
  - /about.html
hero:
  location: "Philadelphia, PA"
  prefix: "Safety assurances for"
  rotate:
    - "learning-enabled robots."
    - "perception-based control."
    - "LLM-enabled robots."
    - "neural feedback loops."
    - "autonomy under uncertainty."
  role: "Postdoctoral Researcher &middot; University of Pennsylvania"
research_themes:
  - icon: redteam
    title: "Safety for LLM-enabled robots"
    text: "Red-teaming robots that plan and act with large language models to expose failures before deployment."
  - icon: reach
    title: "Reachability analysis"
    text: "Certifying the safety of closed-loop systems with neural network controllers and learned perception."
  - icon: filter
    title: "Safety filtering"
    text: "Minimally correcting learned policies at runtime to keep systems safe, even under perception errors and adversarial attacks."
---

## Research

I am a postdoctoral researcher in the [School of Engineering and Applied Science](https://www.seas.upenn.edu/) at the University of Pennsylvania, working with Professor [George Pappas](https://www.seas.upenn.edu/~pappasg/) as part of the [GRASP Lab](https://www.grasp.upenn.edu/).
My research seeks to improve **safety** in robotics by studying the intersection of machine learning and control theory.
At Penn, I focus on safety of robots that use large language models for planning and decision-making, which includes **red-teaming** methods that expose failures before these systems are deployed.
During my PhD, I used **reachability analysis** to develop methods for certifying safety and synthesizing safety filters for closed-loop systems that use learned components for perception and/or control.
The ultimate goal of my work is to develop learning-enabled autonomous systems capable of operating safely in uncertain and dynamic environments, such as those shared with humans or other autonomous agents.

I received my PhD in 2026 and my SM in 2023 from [MIT's Department of Aeronautics and Astronautics](https://aeroastro.mit.edu/), where I worked in the [Aerospace Controls Lab](https://acl.mit.edu/) with Professor [Jonathan How](https://www.mit.edu/~jhow/).
Before that, I earned my Bachelor's degree in Mechanical Engineering from the [University of Iowa](https://me.engineering.uiowa.edu/) in 2020, where I studied geometric and adaptive control with Professor [Venanzio Cichella](https://engineering.uiowa.edu/directory/venanzio-cichella) in the [Cooperative Autonomous Systems Lab](https://cichella.lab.uiowa.edu/).
I also spent a summer working on applied robotics with Dr. Patrick Walters at the [Naval Surface Warfare Center Panama City Division](https://www.navsea.navy.mil/Home/Warfare-Centers/NSWC-Panama-City/).

{% include research-themes.html %}

## Recent Publications

<ul class="pubc-list">
{% assign shown = 0 %}
{% for pub in site.data.publications %}
  {% if shown < 4 and pub.hidden != true %}
    {% unless pub.type contains "thesis" %}
      {% include pub-compact.html %}
      {% assign shown = shown | plus: 1 %}
    {% endunless %}
  {% endif %}
{% endfor %}
</ul>

[All publications](/publications/){: .text-link}

## News

<div class="news" markdown="1">

- <span class="news__date">December 2026</span> The [PhysicalHarm leaderboard](https://physicalharm.pages.dev/) is live! PhysicalHarm is an open benchmark that tests whether LLM agents and VLA policies refuse harmful commands on simulated robots while still carrying out safe ones, and new models, attacks, and defenses are welcome. Read more in our [arXiv paper](https://arxiv.org/abs/2612.10080).
- <span class="news__date">December 2026</span> I will be presenting our work [GUARDIAN: Safety Filtering for Systems with Perception Models Under Adversarial Attack](https://arxiv.org/abs/2602.06026) at CDC in Honolulu on December 18. If you are attending, come find me to chat!
- <span class="news__date">November 2026</span> Our MIT OpenCourseWare course, [The Engineering Student's Guide to Effective Technical Communication](https://ocw.mit.edu/courses/res-16-9960-the-engineering-students-guide-to-effective-technical-communication-spring-2026/), is now live! Built from the AeroAstro Communication Lab's workshops, it pairs short videos with activities on presentations, figure design, research papers, applications, and more.
- <span class="news__date">September 2026</span> I joined the University of Pennsylvania as a postdoctoral researcher in the GRASP Lab, working with Professor George Pappas on safety and red-teaming for LLM-enabled robots.
- <span class="news__date">July 2026</span> I successfully defended my PhD thesis, entitled "Reachability-Based Safety Assurances for Neural Feedback Loops with Bounded Uncertainty"! Watch my defense here: [Defense Video](https://nrober1122.github.io/defense)

</div>

[Archived news](/archived-news/){: .text-link}

## Beyond Research

During my PhD, I was a fellow in the [MIT AeroAstro Communications Lab](https://mitcommlab.mit.edu/aeroastro/).
As a CommLab fellow, I helped develop online resources and worked with peers in one-on-one coaching sessions to build technical communication skills within the department.

[Check out the material I helped prepare](/commlab/){: .text-link}

<!---
A data-driven personal website
======
Like many other Jekyll-based GitHub Pages templates, academicpages makes you separate the website's content from its form. The content & metadata of your website are in structured markdown files, while various other files constitute the theme, specifying how to transform that content & metadata into HTML pages. You keep these various markdown (.md), YAML (.yml), HTML, and CSS files in a public GitHub repository. Each time you commit and push an update to the repository, the [GitHub pages](https://pages.github.com/) service creates static HTML pages based on these files, which are hosted on GitHub's servers free of charge.

Many of the features of dynamic content management systems (like Wordpress) can be achieved in this fashion, using a fraction of the computational resources and with far less vulnerability to hacking and DDoSing. You can also modify the theme to your heart's content without touching the content of your site. If you get to a point where you've broken something in Jekyll/HTML/CSS beyond repair, your markdown files describing your talks, publications, etc. are safe. You can rollback the changes or even delete the repository and start over -- just be sure to save the markdown files! Finally, you can also write scripts that process the structured data on the site, such as [this one](https://github.com/academicpages/academicpages.github.io/blob/master/talkmap.ipynb) that analyzes metadata in pages about talks to display [a map of every location you've given a talk](https://academicpages.github.io/talkmap.html).

Getting started
======
1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Fork [this repository](https://github.com/academicpages/academicpages.github.io) by clicking the "fork" button in the top right. 
1. Go to the repository's settings (rightmost item in the tabs that start with "Code", should be below "Unwatch"). Rename the repository "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and create content & metadata (see below -- also see [this set of diffs](http://archive.is/3TPas) showing what files were changed to set up [an example site](https://getorg-testacct.github.io) for a user with the username "getorg-testacct")
1. Upload any files (like PDFs, .zip files, etc.) to the files/ directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.  
1. Check status by going to the repository settings, in the "GitHub pages" section

Site-wide configuration
------
The main configuration file for the site is in the base directory in [_config.yml](https://github.com/academicpages/academicpages.github.io/blob/master/_config.yml), which defines the content in the sidebars and other site-wide features. You will need to replace the default variables with ones about yourself and your site's github repository. The configuration file for the top menu is in [_data/navigation.yml](https://github.com/academicpages/academicpages.github.io/blob/master/_data/navigation.yml). For example, if you don't have a portfolio or blog posts, you can remove those items from that navigation.yml file to remove them from the header. 

Create content & metadata
------
For site content, there is one markdown file for each type of content, which are stored in directories like _publications, _talks, _posts, _teaching, or _pages. For example, each talk is a markdown file in the [_talks directory](https://github.com/academicpages/academicpages.github.io/tree/master/_talks). At the top of each markdown file is structured data in YAML about the talk, which the theme will parse to do lots of cool stuff. The same structured data about a talk is used to generate the list of talks on the [Talks page](https://academicpages.github.io/talks), each [individual page](https://academicpages.github.io/talks/2012-03-01-talk-1) for specific talks, the talks section for the [CV page](https://academicpages.github.io/cv), and the [map of places you've given a talk](https://academicpages.github.io/talkmap.html) (if you run this [python file](https://github.com/academicpages/academicpages.github.io/blob/master/talkmap.py) or [Jupyter notebook](https://github.com/academicpages/academicpages.github.io/blob/master/talkmap.ipynb), which creates the HTML for the map based on the contents of the _talks directory).

**Markdown generator**

I have also created [a set of Jupyter notebooks](https://github.com/academicpages/academicpages.github.io/tree/master/markdown_generator
) that converts a CSV containing structured data about talks or presentations into individual markdown files that will be properly formatted for the academicpages template. The sample CSVs in that directory are the ones I used to create my own personal website at stuartgeiger.com. My usual workflow is that I keep a spreadsheet of my publications and talks, then run the code in these notebooks to generate the markdown files, then commit and push them to the GitHub repository.

How to edit your site's GitHub repository
------
Many people use a git client to create files on their local computer and then push them to GitHub's servers. If you are not familiar with git, you can directly edit these configuration and markdown files directly in the github.com interface. Navigate to a file (like [this one](https://github.com/academicpages/academicpages.github.io/blob/master/_talks/2012-03-01-talk-1.md) and click the pencil icon in the top right of the content preview (to the right of the "Raw | Blame | History" buttons). You can delete a file by clicking the trashcan icon to the right of the pencil icon. You can also create new files or upload files by navigating to a directory and clicking the "Create new file" or "Upload files" buttons. 

Example: editing a markdown file for a talk
![Editing a markdown file for a talk](/images/editing-talk.png)

For more info
------
More info about configuring academicpages can be found in [the guide](https://academicpages.github.io/markdown/). The [guides for the Minimal Mistakes theme](https://mmistakes.github.io/minimal-mistakes/docs/configuration/) (which this theme was forked from) might also be helpful.

---
permalink: /
title:
excerpt: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
homepage_feature_row:
  - image_path: publications/nfls.png
    title: "Neural Feedback Loop Verification"
  - image_path: publications/cadrl_stata.gif
    title: "Socially Aware Motion Planning"
  - image_path: publications/jackal_offroad_small.png
    title: "High-Speed Off-Road Navigation"
---

I am currently an Assistant Professor at Northeastern University, with a joint appointment in the Department of Electrical & Computer Engineering and the Khoury College of Computer Sciences.
I direct the [**Autonomy & Intelligence Laboratory**](https://neu-autonomy.github.io/lab_website) at Northeastern University.

---

<span style="color:blue">**Prospective Lab Members:**</span> Please take a look at [this page](https://neu-autonomy.github.io/lab_website/joinus) to see our current openings and express your interest using the relevant form. Unfortunately, I cannot respond to every email. Instead, by entering your info in the correct form, I can take a closer look when I am looking to hire for that position.

---

My research lies at the intersection of robotics, deep learning, and control theory, with the goal of developing **certifiable learning machines**.
This means creating robots that discover how to do cool behaviors -- with guarantees on safety, reliability, and efficiency.
Some specific techniques of interest are: reinforcement learning (RL), reachability analysis, learning cost-to-go functions,  bridging semantic perception and motion planning, and model predictive control (MPC).
A key application area of interest is **navigation in challenging environments**, such as off-road (e.g., forests, deserts) and alongside humans (e.g., on busy sidewalks, in crowded buildings).

Previously, I was a Visiting Faculty Researcher with Google's [People + AI Research (PAIR)](https://research.google/teams/brain/pair/) team, developing novel techniques for explainable and trustworthy AI.
Before that, I was a Research Scientist and Postdoctoral Associate at the MIT Department of Aeronautics and Astronautics, working on the [DARPA RACER](https://www.darpa.mil/news-events/2022-01-13) program, the [ARL SARA](https://www.arl.army.mil/business/collaborative-alliances/current-cras/sara-cra/sara-overview/) program, and advancing the field of certifiable learning.
I received the PhD (2020), SM (2017), and SB (2015) degrees from MIT in Mechanical Engineering.

---

{% include homepage_feature_row %}

Selected Awards
------
- Runner-Up: Best Paper Award ([1st Workshop on Formal Verification of Machine Learning, ICML 2022](https://www.ml-verification.com/home))
- Editors' Top 5 Published Articles of 2021 (IEEE Access)
- Winner: Best Paper Award on Cognitive Robotics (IROS 2019)
- Winner: Best Student Paper (IROS 2017)
- Finalist: Best Paper Award on Cognitive Robotics (IROS 2017)
- Finalist: Best Multi-Robot Systems Paper (ICRA 2017)
- iCampus Student Prize Winner for [ofcourse.mit.edu](https://ofcourse.mit.edu)

Recent Talks
------

<div class="row">
    <div class="col-sm-6" align="center">
        <h5 class="section-heading">Certifiable Learning Machines (Sep. 2022)</h5>
        <iframe width="356" height="200" src="https://www.youtube.com/embed/CaBBSDjQ-zM" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display: block;"></iframe>
    </div>
    <div class="col-sm-6" align="center">
        <h5 class="section-heading">Tutorial on NN Verification in Control (Dec. 2021)</h5>
        <iframe width="356" height="200" src="https://www.youtube.com/embed/juiyRPUwetM" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display: block;"></iframe>
    </div>
    <div class="col-sm-6" align="center">
        <h5 class="section-heading">PhD Thesis Defense (June 2020)</h5>
        <iframe width="356" height="200" src="https://www.youtube.com/embed/S_I7MrOgyY8" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display: block;"></iframe>
    </div>
</div>

--->
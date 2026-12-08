---
title: "GUARDIAN: Safety Filtering for Systems with Perception Models Under Adversarial Attack"
short_title: GUARDIAN
pub_key: rober2026guardian
affiliations: Massachusetts Institute of Technology
excerpt: "A safety filter that keeps systems with neural network state estimators safe under adversarial observation attacks."
header:
  teaser: /images/projects/guardian/teaser.png
---

<figure class="proj-fig proj-fig--teaser">
  <img src="{{ site.baseurl }}/images/projects/guardian/teaser.png" alt="Overhead view of an aircraft taxiing on a runway. With an adversarially perturbed camera observation, the unfiltered aircraft veers off the runway, while the GUARDIAN-filtered aircraft stays on it." width="508" height="373">
  <figcaption>A small adversarial perturbation to the camera image drives the unfiltered aircraft off the runway. GUARDIAN keeps it safe.</figcaption>
</figure>

## Abstract

Safety filtering is an effective method for enforcing constraints in safety-critical systems, but existing methods typically assume perfect state information. This limitation is especially problematic for systems that rely on neural network (NN)-based state estimators, which can be highly sensitive to noise and adversarial input perturbations. We address these problems by introducing GUARDIAN: Guaranteed Uncertainty-Aware Reachability Defense against Adversarial INterference, a safety filtering framework that provides formal safety guarantees for systems with NN-based state estimators. At runtime, GUARDIAN uses neural network verification tools to provide guaranteed bounds on the system's state estimate given possible perturbations to its observation. It then uses a modified Hamilton-Jacobi reachability formulation to construct a safety filter that adjusts the nominal control input based on the verified state bounds and safety constraints. The result is an uncertainty-aware filter that ensures safety despite the use of an NN estimator with noisy, possibly adversarial, observations. Theoretical and numerical results show how GUARDIAN effectively defends systems against adversarial attacks that would otherwise cause violation of safety constraints.

## Approach

<ol class="proj-steps">
  <li><strong>Find state uncertainty bounds:</strong> Given an observation and an attack budget &epsilon;, neural network verification (e.g., CROWN) bounds every state estimate the network could output under any perturbation of that size. Adding the estimator's nominal error bound gives a set guaranteed to contain the true state.</li>
  <li><strong>Filter the control:</strong> A Hamilton-Jacobi reachability value function, evaluated over that whole set rather than at a single estimate, picks a control input that keeps every state in the set safe. When the nominal controller is already safe, commands pass through unchanged.</li>
</ol>

## Results

<figure class="proj-fig">
  <img src="{{ site.baseurl }}/images/projects/guardian/taxinet-trajectory.png" alt="Cross-track error versus distance along the runway. The unfiltered trajectory crosses the 10 m safety limit; GUARDIAN's trajectory and its sampled trajectories stay within the limits." width="1799" height="799" loading="lazy">
  <figcaption><strong>Vision-based taxiing (TaxiNet).</strong> Trajectories of a taxiing aircraft whose camera images are adversarially perturbed. Without a filter the aircraft leaves the runway; with GUARDIAN the true state stays within the verified bounds and the safe set. The filter runs in about 32&nbsp;ms per step.</figcaption>
</figure>

<figure class="proj-fig">
  <img src="{{ site.baseurl }}/images/projects/guardian/landmark-vulnerability.png" alt="Two-by-two grid of trajectories for a robot localizing from landmarks, comparing square and triangular landmark layouts and standard HJ reachability versus GUARDIAN." width="1257" height="1042" loading="lazy">
  <figcaption><strong>State-dependent vulnerability.</strong> A robot estimates its position from landmark observations. Triangular layouts (right) are more vulnerable to attack than square ones (left). Standard HJ reachability (top) does not ensure safety, while GUARDIAN (bottom) does by quantifying state uncertainty. The verified set volume tracks the Fisher information condition number.</figcaption>
</figure>

<figure class="proj-fig">
  <div class="proj-fig__grid">
    <img src="{{ site.baseurl }}/images/projects/guardian/comparison-conservatism.png" alt="State versus time for GUARDIAN, R-CBF, MR-CBF, and R-CBF-QP under a moderate attack." width="870" height="467" loading="lazy">
    <img src="{{ site.baseurl }}/images/projects/guardian/comparison-large-error.png" alt="State versus time for the same methods under a larger attack, where only GUARDIAN stays safe." width="870" height="467" loading="lazy">
  </div>
  <figcaption><strong>Comparison to measurement-robust CBFs.</strong> Left: GUARDIAN is less conservative than MR-CBFs and R-CBFs, and safer than R-CBF-QPs. Right: under larger state estimate errors, GUARDIAN remains safe where the other methods do not.</figcaption>
</figure>

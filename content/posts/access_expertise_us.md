---
title: Democratising Medical Ultrasound Means More Than Making the Scanner Portable
date: 2026-08-25
description: A recent experience as a patient made me return to a question that has shaped how I think about my research: **what does it actually mean to make advanced healthcare more accessible?**

Living in Munich, I am fortunate to have access to specialised clinicians, advanced diagnostic imaging, and treatment options that remain unevenly available across healthcare systems. Experiencing that system from the patient side made the distinction between access to a technology and access to the expertise required to use it feel less abstract.

Medical ultrasound offers a useful case through which to examine that distinction. The hardware has become smaller, cheaper, and easier to move, and handheld systems can bring imaging into settings where CT or MRI would be impractical. Once the scanner can travel, another question appears: what else has to travel with it?
tags:
  - research
  - ultrasound
  - perspective
---

# Democratising Medical Ultrasound Means More Than Making the Scanner Portable

A recent experience as a patient made me return to a question that has shaped how I think about my research: **what does it actually mean to make advanced healthcare more accessible?**

Living in Munich, I am fortunate to have access to specialised clinicians, advanced diagnostic imaging, and treatment options that remain unevenly available across healthcare systems. Experiencing that system from the patient side made the distinction between access to a technology and access to the expertise required to use it feel less abstract.

Medical ultrasound offers a useful case through which to examine that distinction. The hardware has become smaller, cheaper, and easier to move, and handheld systems can bring imaging into settings where CT or MRI would be impractical. Once the scanner can travel, another question appears: **what else has to travel with it?**

## Access has more than one layer

The unequal distribution of medical imaging is not simply a question of scanner availability. WHO notes that many low and lower-middle income countries face both limited access to imaging equipment and shortages of healthcare workers trained to use it [1]. Analyses of medical imaging capacity similarly describe large disparities in both equipment and workforce, particularly in lower-resource health systems [2,3].

This makes it useful to separate several forms of access. There is **hardware** access: whether an appropriate device is available. There is **acquisition** access: whether someone can obtain observations that answer the clinical question. And there is **interpretation** access: whether those observations can be converted into clinically useful information.
These forms of access do not necessarily improve together. Portable ultrasound can bring the device to the patient, while teleradiology can separate interpretation from geography. Ultrasound adds another layer because image acquisition itself is interactive. Someone still has to be next to the patient, find the acoustic window, and determine whether the relevant anatomy has actually been visualised.

## Why ultrasound complicates the picture

In many computer vision problems, the image exists before the computational problem begins. Ultrasound is different because the operator determines which image is produced in the first place.

Probe position and orientation determine which anatomy enters the field of view. Probe pressure can alter soft tissue geometry. The operator searches for acoustic windows, adjusts acquisition settings, recognises artefacts, and decides when enough information has been collected.

The image is also shaped by the physics of ultrasound propagation. Attenuation, scattering, reflection, acoustic shadowing, beamforming, and device dependent processing all influence what appears on the screen. The same anatomy can therefore look different from two probe positions. A structure may be obvious from one direction and almost invisible from another. A strong reflector can hide what lies behind it, and an unfavourable insonation angle can make an interface difficult to distinguish.

When a structure or feature is not visible in an ultrasound image, the reason may be anatomical, but it may also be observational: the current probe position, acoustic window, or acquisition conditions may simply not reveal it.

That distinction changes the computational problem. If acquisition determines what information becomes available for interpretation, then analysing an already acquired frame addresses only part of the task. The next question is whether some of the reasoning that currently happens during acquisition can also be supported computationally.

## Moving AI upstream

Most medical AI is still described as something that happens after acquisition: segmentation, classification, detection, or measurement. Ultrasound creates an opportunity to move part of that intelligence earlier.

There is early evidence from real patient studies that AI supporting parts of ultrasound acquisition is feasible. In one study, nurses with no previous echocardiography experience used real time guidance to scan 240 patients. Their examinations were compared with scans acquired by trained sonographers, and for most cardiac measurements there was no significant difference [4]. A later international study across centres in the United States and France found a similar pattern: novice users supported by AI were able to acquire scans that allowed cardiac assessments comparable to those based on expert examinations [5].

These studies show that AI can already intervene during acquisition, not only after the images have been collected. In that setting, computer vision is no longer only interpreting the output of an imaging process; it is participating in the process that determines what gets observed.

## From guidance to active perception

Once acquisition becomes part of the computational problem, ultrasound starts to resemble an active perception problem. Instead of analysing each frame independently, the system can maintain an evolving belief about the underlying anatomical or functional state and update it as new measurements arrive. Recent work on cognitive ultrasound takes this view explicitly, treating acquisition and perception as a closed loop in which future measurements are selected to reduce uncertainty and increase information gain [6].

This is close to how experienced operators already work. They do not acquire one image and stop; they move the probe, compare views, revisit uncertain regions, and gradually build an understanding of the anatomy. Each new view updates an internal understanding of what has been seen and what remains uncertain. For an intelligent system, that internal state could take different forms, including a spatial or reconstructed representation of the anatomy. The important shift is from interpreting individual images to reasoning over the evolving state of the examination.

## Reconstruction as reasoning across incomplete observations

Three dimensional ultrasound reconstruction is often framed as a geometric problem: recover a volume or surface from a sequence of two dimensional observations. But if each frame is a partial observation, another way to view it, is as a mechanism for accumulating evidence across incomplete views.

One image may contain information another misses, and several imperfect observations may jointly constrain the anatomy more strongly than a single frame. The relevant questions then extend beyond whether the reconstruction looks convincing. Which regions are actually supported by observations? Which remain uncertain? Has enough information been acquired? Would another view materially change the estimate? Could several non ideal acquisitions compensate for the fact that an operator did not reproduce one canonical view exactly?

## What happens when the system leaves the development environment?

Reconstruction and multi view reasoning can provide an internal representation of what the examination has captured so far, which the system can then use to reason about what is known, what remains uncertain, and what information may still be missing.

That internal state is not determined only by the sequence of views that was collected. It also depends on the conditions under which those views were formed. The same acquisition sequence can produce different observations with a different operator, scanner, transducer, preset, or tissue interaction, and the system may therefore construct a different representation of the same underlying anatomy. Once that representation becomes the basis for further reasoning, this variability matters beyond reconstruction itself. If the system is expected to decide what has been seen, what is still missing, or what should be acquired next, those decisions need to remain reliable even when the observations used to build that state change across operators, devices, and clinical environments. 

Suppose an AI assisted ultrasound system works well in the academic centre where it was developed and is then deployed more broadly. Several variables can change at once: the scanner manufacturer, transducer, imaging preset, post processing pipeline, operator experience, acquisition habits, clinical workflow, and patient population.

From a machine learning perspective, these are familiar sources of **distribution shift**. In this setting, however, the shift is not only an accidental deployment problem. It appears partly because the technology is reaching more settings.

The moment a system leaves the environment in which it was developed, its deployment conditions become more heterogeneous. Broader access is therefore not only a larger deployment. It is also a broader distribution.

**greater access → greater deployment heterogeneity → greater distribution shift → greater robustness requirements**

The robustness problem is therefore not independent of the accessibility goal and we can already see this in practice. When fetal ultrasound models were evaluated across centres in five African countries, their performance dropped in the new clinical settings. Limited local adaptation recovered part of that loss, but it also showed that maintaining performance across sites may require additional data and intervention [7].

As a system moves into more hospitals, devices, and patient populations, it becomes harder to assume that the conditions seen during development will stay the same. And if every new setting requires new labels, retraining, or technical support, then part of the access problem has simply moved somewhere else.
That is why robustness matters here not only as a machine learning problem, but also as part of the question of access.

## What should count as success?

Medical AI is naturally evaluated through metrics such as AUROC, sensitivity, specificity, Dice score, or measurement error. These remain necessary, but if broader access is part of the motivation, they do not describe the full outcome.

Other questions become relevant. How much training does the intended operator require? How often does acquisition guidance result in an insufficient examination? How stable is performance when the scanner or probe changes? How much local data or technical support is required at a new site? Can the system recognise when the relevant anatomy has not been adequately observed, or when it is operating outside the conditions in which it was validated? How much specialist time is still needed per examination, and how often does the scan have to be repeated?

There is also a more fundamental question about the assumptions we make about acquisition. If the system is intended to support operators with different levels of experience, perhaps we should not expect every examination to contain the same ideal views acquired in the same way. Can a system instead reason across incomplete observations, keep track of what has already been seen, and distinguish uncertainty caused by ambiguous findings from uncertainty caused by missing information?

These outcomes are harder to capture than benchmark accuracy, but they are closer to the healthcare problem that motivates the technology. Ultimately, the question is not only whether the model performs well, but whether it allows diagnostically useful ultrasound to be obtained in settings where it would otherwise be difficult to provide.

## Back to the question of access

This brings me back to the question from the beginning: **what else has to travel with the scanner?**

Portable hardware addresses one part of access. Interpretation expertise can, in principle, be delivered remotely, but ultrasound acquisition is harder to separate because the person next to the patient still determines what information is collected.

AI guided acquisition suggests that some of this expertise can be supported computationally. Active perception takes the idea further by allowing the system to reason not only about the current image, but about what has already been observed and what still needs to be acquired. Reconstruction and multi view representations can provide part of the internal state on which that reasoning depends.

Making ultrasound more accessible therefore means more than bringing the device to new settings. It also means making the acquisition process less dependent on reproducing exactly the conditions under which expert examinations are normally performed, while still obtaining information that is clinically useful. As the range of operators, scanners, patients, and environments expands, the system also has to remain reliable across that variation. The challenge is not simply to make the scanner portable, but to make the capability around it portable as well.

## References

1. World Health Assembly. Strengthening medical imaging capacity. Resolution WHA78.13. Geneva: World Health Organization; 2025.
2. Frija G, Blažić I, Frush DP, et al. How to improve access to medical imaging in low- and middle-income countries. EClinicalMedicine. 2021.
3. Hricak H, Abdel-Wahab M, Atun R, et al. Medical imaging and nuclear medicine: a Lancet Oncology Commission. Lancet Oncology. 2021.
4. Narang A, Bae R, Hong H, et al. Utility of a deep learning algorithm to guide novices to acquire echocardiograms for limited diagnostic use. JAMA Cardiol. 2021;6(6):624–632. doi:10.1001/jamacardio.2021.0185.
5. Trost B, Rodrigues L, Ong C, et al. Artificial intelligence empowers novice users to acquire diagnostic quality echocardiography. JACC Adv. 2025;4(8):102005. doi:10.1016/j.jacadv.2025.102005.
6. van Sloun RJG. Active inference and deep generative modeling for cognitive ultrasound. *IEEE Trans Ultrason Ferroelectr Freq Control.* 2024;71(11):1478–1490. doi:10.1109/TUFFC.2024.3466290.
7. Sendra Balcells C, Campello VM, Torrents Barrena J, et al. Generalisability of fetal ultrasound deep learning models to low resource imaging settings in five African countries. *Sci Rep.* 2023;13:2728. doi:10.1038/s41598-023-29490-3.

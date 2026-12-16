---
title: Doing Research
topic: research
---

## Big P and little p

- **Big P** is the large problem in the state of the world. It should be worth caring about for everyone in your audience, and it frames why your work matters.
- **Little p** is the specific part of the big problem your work addresses. Research questions target a little p, and the gap usually sits at the little p level. Make the little p as specific as possible.
- A little p chips away at a facet of the big P, and there are little p's all the way down.
- Some studies, such as ethnographic work, surface new little p's instead of solving one. The results of any study can open new little p's.
- Keep the big P in view throughout a project; don't dig into little p's while losing sight of it.

## Finding problems worth working on

- **Work on important problems.** Important results come from important questions ([Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html); [Kung](https://www.eecs.harvard.edu/htk/phdadvice/)), or as Patterson puts it, solve a problem someone cares about ([Patterson](https://people.eecs.berkeley.edu/~pattrsn/talks/BadCareer.pdf)). Start from a real-world problem or puzzle, then ask whether it also matters to academia.
- **Pick problems you can attack.** A problem is important when you have a reasonable attack on it ([Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html)). Difficulty and importance are different things, and important work often unifies, connects, or enables other work ([Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Ground the problem in the literature.** A research problem is a gap between the current and ideal state with no acceptable solution, documented by several sources. A topic, a hunch, or a yes/no question isn't a research problem on its own ([Ellis and Levy](http://inform.nu/Articles/Vol11/ISJv11p017-033Ellis486.pdf); [Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).
- **Something nobody has studied is not automatically worth studying.** Nobody has tested whether you can sit in every chair, and it isn't a useful question. You don't need to study every chair to know a chair will hold your weight.
- **Don't exaggerate the distance from previous work.** It is very unlikely that nobody has looked into a question worth asking. Name the closest prior work on every dimension and say exactly what you do differently.
- **Let the justification fall out of the problem.** The gap should be a clear missing space or a consequential difference from previous approaches, not a contrived intersection.
- **Use idea-generation patterns.** Tabulate papers by assumptions, methods, and data and look for empty cells; extend your own work along new dimensions; apply tools or data only you have; reproduce prior work; mine "future work" sections; talk to practitioners about their pain points ([Qian](https://medium.com/digital-diplomacy/how-to-look-for-ideas-in-computer-science-research-7a3fa6f4696f); [Ellis and Levy](http://inform.nu/Articles/Vol11/ISJv11p017-033Ellis486.pdf); [Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).
- **Read and work across fields.** Mastering a neighboring field others ignore gives you an advantage ([Qian](https://medium.com/digital-diplomacy/how-to-look-for-ideas-in-computer-science-research-7a3fa6f4696f); [Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Look where others aren't.** Be wary of crowded, fashionable subfields, and look for confused areas that may hide a simplifying idea ([Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/); [Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).
- **Don't clout chase** or pursue projects with a mindset of doing it before someone else does. High quality research takes time. Aim for work that would still be insightful decades from now.
- **Keep a running list of big problems.** Hold 10 to 20 important problems in mind and set aside regular time to think about them ([Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html); [Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Brainstorm every day.** Set aside 15 to 20 minutes daily. Most of your ideas will be average, so the reliable way to find a good one is to generate many and learn which to throw away. Don't judge ideas too early, and keep a journal of ones you can't pursue yet ([Das](https://sauvik-das.medium.com/always-be-epic-97bf5dcd8ba5); [Das, onboarding](https://spud.gitbook.io/onboarding/week-1/two-daily-habits-to-start-now)).
- **How ambitious to be early on?** There's mixed advice.
  - [Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/) advises beginners to work mainly on tractable problems.
  - [Kung](https://www.eecs.harvard.edu/htk/phdadvice/) warns against goals too big to finish.
  - [Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html) emphasizes daring to take on important problems.
- **Talk to experienced people before committing.** Ask senior researchers what remains unresolved, and talk to the audience you hope will care ([Ellis and Levy](http://inform.nu/Articles/Vol11/ISJv11p017-033Ellis486.pdf); [Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).

> "People always say to follow your passion and it will lead to the thing you should do. But if you like a lot of different things, it doesn't matter which one you pick, because you'll be happy no matter which you end up with. Do the things you're excited about, and even if you're picking one among many, know that you'll be happy, and you can worry about writing a cohesive narrative onto it later."
>
> -[Sarah Scheffler](https://www.sarahscheffler.net)

<div class="exercise" markdown="1">
### Exercise: map your research space

1. Write your problem in the middle. List the populations or contexts it affects and how you'd measure it.
2. **Problem abstraction:** What class of problems is this one instance of? List other places the same problem shows up.
3. **Active ingredient:** What do you hypothesize is making the difference?
4. **Current strategies:** How do people currently try to solve this class of problems, technical or not?
5. Draw lines between strategies, populations, and active ingredients. Circle the holes: combinations nobody has tried.

Example: a project on conversation branching for virtual patients led to the abstraction "where is retrying important?", which pointed to parallel work in sports, learning sciences, educational games, music, and design prototyping.
</div>

## Reading papers

S. Keshav's [three-pass method](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf) is a common approach:

- **Pass 1 (5 to 10 minutes).** Read the title, abstract, introduction, section headings, and conclusions, and glance at the references. Then answer the "five Cs": *category* (what type of paper is it?), *context* (what work does it build on?), *correctness* (do the assumptions look valid?), *contributions* (what are the main ones?), and *clarity* (is it well written?). Decide whether to keep going.
- **Pass 2 (up to an hour).** Read carefully but skip proofs and details. Look closely at figures and graphs, and mark references you haven't read.
- **Pass 3 (several hours).** Virtually recreate the work: make the same assumptions and see whether you'd reach the same conclusions. The third pass surfaces hidden assumptions and ideas for future work.

More advice on reading:

- **Write as you read.** Take margin notes, restate ideas in your own words for your future self, and record questions, assumptions, and ideas for future work ([Eisner](https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html); [Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).
- **Read creatively as well as critically.** Ask what is good in a paper, where else it could apply, and what you would do next. Judging why papers are good or bad builds your own taste ([Eisner](https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html); [Qian](https://medium.com/digital-diplomacy/how-to-look-for-ideas-in-computer-science-research-7a3fa6f4696f)).
- **Give hard papers time.** In a new area a paper can take hours. Start early, read slowly, read with a friend, and go to background material when stuck ([Eisner](https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html)).
- **Read a few papers deeply and skim the rest.** Nielsen suggests picking about a dozen key papers a year to read carefully while skimming widely ([Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Balance reading with your own thinking.** Hamming warns against absorbing others' solutions before thinking a problem through yourself, and Kung says thinking matters more than reading. Eisner and Keshav put more weight on careful reading ([Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html); [Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).

## Searching and managing the literature

- **Ask an expert.** Find people who have already synthesized the literature for you, from the top down (review papers, book chapters) and from the bottom up (one strong paper, expanded outward). Your advisor's papers and what they cite, related work sections, course reading lists, labmates, and the authors themselves are all good starting points, and senior people can name their favorite papers ([Kung](https://www.eecs.harvard.edu/htk/phdadvice/)). Ask your advisor for a starter reading list of core papers in your area and your methods, and work through it in your first month or so. Reading early keeps you from spending a year on a project and then learning from a reviewer that it has been done ([Das](https://spud.gitbook.io/onboarding/resources/starter-reading-list)).
- **Turn each search into a question.** Break your area into smaller p's or subquestions first. Each search should be a question, not a cluster of broad ideas.
- **Track your keywords.** Start from your research question, circle the most important terms, think of synonyms, and collect new keywords from your first pass. Ask scientists in nearby areas what they call it.
- **Start from a few recent papers and follow citations both ways.** Find three to five recent papers or a survey, read their related-work sections, then follow references backward and citing papers forward until no new work appears ([Keshav](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf); [Ellis and Levy](http://inform.nu/Articles/Vol11/ISJv11p017-033Ellis486.pdf)).
- **Identify the key people and venues.** Notice which authors recur, check their websites, and browse recent proceedings of the top venues. ([Keshav](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf)).
- **Use existing guides.** Surveys, syllabi, tutorials, textbook chapters, and dissertation literature reviews save time. Eisner suggests reading later explanations of an idea before its original paper ([Eisner](https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html)).
- **Keep a searchable record of what you read**, such as a notes file with a citation at the top of each entry, or a spreadsheet with one row per source and columns for conclusions and your reactions ([Eisner](https://www.cs.jhu.edu/~jason/advice/how-to-read-a-paper.html); [A Lawn Unto Herself](https://alawuntoherself.com/2016/05/20/how-i-use-excel-to-manage-my-literature-review/)). It should support synthesis, not only storage. Write down each paper's key contribution to you, and share the list (with your keywords) with your advisor so they can spot blind spots.

## Research questions and hypotheses

A good research question expresses a gap or new direction in the literature, is specific enough to be meaningful, can be answered with available methods and data, and provides the basis for understanding your paper's contribution. Expect to iterate between literature, data, and methods; it is normal to refine questions once you see what your data can answer.

- **Gap in the literature.** Existing knowledge is always incomplete: studies contradict each other, prior results are puzzling, some cases are understood while other important cases are not, or we know very little about a phenomenon. Your literature review should make the gap clear, and your research questions say exactly what you intend to fill in.
- **Meaningful in context.** Specificity depends on how mature the area is. A first paper on a new phenomenon can ask, in effect, "What's going on here?" In a mature area, questions fill in critical details or compare approaches in a crowded field.
- **Answerable.** This often requires iterating between literature, data, and analysis methods. It is not unusual to gain access to data and work backward to the questions it can answer.
- **A basis for your contribution.** Readers can only understand your contribution if they know what came before. Your research questions are a precise statement of what you intend to contribute.

For example, Gilbert and Karahalios (CHI 2009) asked: "The existing literature suggests seven dimensions of tie strength... As manifested in social media, can these dimensions predict tie strength? In what combination?" and "What are the limitations of a tie strength model based solely on social media?"

- **Test a question against explicit criteria.** Is it interesting, theoretically sound, important, novel, and informative under every plausible outcome ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf))?
- **Write the argument for your question as claims with evidence.** A short chain of claims, each backed by sources, is quick to revise and easy to get feedback on. Expect readers to ask "says who?" and "based on what?" ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).
- **Derive questions in order.** Topic leads to problem, problem to goals, goals to specific answerable questions, and questions to method ([Ellis and Levy](http://inform.nu/Articles/Vol11/ISJv11p017-033Ellis486.pdf)).
- **Generalize from small observations.** Pursue a surprising small finding if it may belong to a larger space, and solve problems as instances of a class ([Qian](https://medium.com/digital-diplomacy/how-to-look-for-ideas-in-computer-science-research-7a3fa6f4696f); [Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html)).

William McGuire's [49 heuristics for generating hypotheses](https://web.archive.org/web/20180430200345/http://www2.psych.ubc.ca/~schaller/528Readings/McGuire1997.pdf) fall into five groups:

- **Notice provocative occurrences.** Explain outliers that break a trend, ask why a familiar trend exists, and collect practitioners' working assumptions as testable propositions.
- **Simple conceptual analysis.** Account for the opposite of an obvious hypothesis, reverse the direction of causality, push a hypothesis to an extreme, and propose moderators.
- **Complex conceptual analysis.** Generate several explanations for one relation, look for counterforces hiding an obvious relation, and borrow concepts from other domains.
- **Reinterpret past research.** Explain irregularities in a single study, and reconcile conflicting results by finding moderators.
- **Collect or reanalyze data.** Allow open-ended responses, take part in the research routine yourself, and examine the residuals of your models.

## Choosing a first project

Can you articulate:

- The hole in previous research
- The impact if you fill the hole
- The risks involved in trying to fill it
- The novel angle and methods you would use
- The scope and speed at which you can fill it
- How well it aligns with your interests and values

The Heilmeier Catechism asks similar questions: What are you trying to do, with no jargon? How is it done today, and what are the limits of current practice? What is new in your approach, and why do you think it will succeed? Who cares? What are the risks? How long will it take? What are the midterm and final "exams" that check for success?

> "Sometimes what your advisor thinks is a good first project is actually a good last project."
>
> -[Nicolas Christin](https://www.andrew.cmu.edu/user/nicolasc/)

<div class="exercise" markdown="1">
### Exercise: 10 research questions in 10 minutes

Set a timer and write ten research questions about your area, one per minute. Don't judge them as you go. Afterward, pick the two most promising and check each against the questions above.
</div>

<div class="exercise" markdown="1">
### Exercise: plan backward from the paper

Imagine it's a year from now and you're writing the paper on your first project. What is it about, and what contribution does it make? List the steps that contribution requires, such as a system to build or a study to run. Then list what each of those steps requires, and keep going until you reach steps you can start today ([Das](https://spud.gitbook.io/onboarding/week-4/backprop)).
</div>

## Designing studies

- **Let the question choose the method.** Comparisons call for controlled designs, while questions about barriers call for qualitative work ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).
- **Check validity, feasibility, and ethics.** Do your measures capture the construct? Does the design support causal claims? Will results generalize? Do you have the skills and resources? What harms are possible ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf))?
- **Pilot everything.** Pilot every element of the study and the analysis before collecting real data ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)). Build throwaway prototypes and vary one parameter at a time ([Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).
- **Outline the paper before running the study.** Draft the introduction, claims, related work, method, analysis plan, and limitations, then review it as a peer reviewer would ([Ko](https://faculty.washington.edu/ajko/papers/Ko2019StudyDesign.pdf)).
- **Keep designs simple and reproducible** ([Patterson](https://people.eecs.berkeley.edu/~pattrsn/talks/BadCareer.pdf)), and expect your plan to change during execution ([Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).

<div class="exercise" markdown="1">
### Exercise: plan a lean test

Write down the core assumption your project depends on. Then design the smallest, cheapest thing you could do to validate or invalidate it: a handful of interviews, a paper prototype, a pilot study, or a quick look at existing data. List three pieces of evidence that this test will teach you what you need to know.
</div>

## Kinds of contributions

Wobbrock and Kientz describe [seven types of HCI research contributions](https://faculty.washington.edu/wobbrock/pubs/interactions-16.pdf), each judged differently:

- **Empirical:** findings from data, judged on importance and sound methods.
- **Artifact:** systems, tools, and techniques, judged on what they make possible.
- **Methodological:** new research or design methods, judged on utility, reliability, and validity.
- **Theoretical:** concepts, models, and frameworks, judged on novelty and power to explain and predict.
- **Dataset:** a useful corpus, judged on usefulness and representativeness.
- **Survey:** a synthesis of a mature topic, judged on completeness and organization.
- **Opinion:** an argument, judged on evidence and fair treatment of opposing views.

A paper can make more than one contribution, but name the primary one. Artifact papers don't require an empirical study.

## Habits of effective researchers

- **Seek feedback and critics.** Hold project reviews with outsiders and avoid working in isolation ([Patterson](https://people.eecs.berkeley.edu/~pattrsn/talks/BadCareer.pdf); [Kung](https://www.eecs.harvard.edu/htk/phdadvice/)).
- **Give real feedback on others' early ideas.** If you have concerns about a labmate's idea, say so and explain how it could be better. Agreeing with everything helps no one ([Das](https://sauvik-das.medium.com/always-be-epic-97bf5dcd8ba5)).
- **Surround yourself with stimulating people.** Talk regularly with labmates, attend reading groups, and start one if none exists ([Hamming](https://www.cs.princeton.edu/~jrex/teaching/spring2005/fft/hamming.html); [Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Write down a vision.** Decide what kind of researcher you want to become, and aim for a combination of abilities few others have ([Nielsen](https://web.archive.org/web/20260824165302/https://michaelnielsen.org/blog/principles-of-effective-research/)).
- **Keep practicing new skills.** Pick courses and internships that stretch you, and watch for complacency, such as when your new ideas don't excite you but look like a safe paper ([Das](https://sauvik-das.medium.com/always-be-epic-97bf5dcd8ba5)).
- **Write to think.** Writing extends your reasoning ([Blum](https://www.cs.cmu.edu/~mblum/research/pdf/grad.html)).
- **Develop your own research taste.** Early on, it's natural to judge your work by other people's opinions: your advisor, reviewers, the audience at a talk. Over time, develop your own sense of what good research is. Different communities value different kinds of work, so one community's judgment doesn't define the value of yours.
- **Handling conflict.** Hamming advises picking your battles and presenting accomplished facts instead of asking permission. Nielsen advises addressing conflicts directly and early, after preparing for the conversation.

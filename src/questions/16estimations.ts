import type { IQuestion } from '../types/IQuestion';
import sprintBurndownImage from '../assets/sprint-burndown.png';

export const questions16: Omit<IQuestion, 'id'>[] = [
  {
    title: 'Story points - what are they used for?',
    answer: `Story points are used to estimate the effort required to complete a task. They do not measure time in hours directly; instead, they measure the overall effort, complexity, uncertainty, and risk involved in finishing the task.

Many teams use Fibonacci numbers, such as 1, 2, 3, 5, 8, and 13, to emphasize that estimates become less precise for larger tasks.`,
    tag: '16 Estimations',
  },
  {
    title: 'Story points pros and cons',
    answer: `
Pros:
1. Measures complexity and unknowns better than time
2. Is less dependent on the seniority of the developer assigned to the task

Cons:
1. Is abstract and difficult to explain or convert directly into time
2. Requires team knowledge and experience to estimate consistently
    `,
    tag: '16 Estimations',
  },
  {
    title: 'Time (hours) estimation pros and cons',
    answer: `
Pros:
1. Is intuitive and understandable for managers, developers, and clients
2. Fits budgeting, billing, and deadline planning

Cons:
1. Ignores complexity and risk, so it cannot reliably estimate uncertain work
2. Can vary significantly between a junior and a senior developer
    `,
    tag: '16 Estimations',
  },
  {
    title: 'Sprint burndown',
    answer: `A sprint burndown is a graph that shows the remaining sprint work over time. It tracks remaining tasks, story points, or estimated hours against the sprint timeline.`,
    image: sprintBurndownImage,
    tag: '16 Estimations',
  },
  {
    title: 'Sprint velocity',
    answer: `Sprint velocity is the average amount of work completed by the team per sprint. Work is counted only after it satisfies the Definition of Done. Velocity is used to forecast how much work the team can realistically complete in upcoming sprints. It is best calculated from the previous 3-5 sprints.`,
    tag: '16 Estimations',
  },
  {
    title: 'Estimation techniques',
    answer: `
1. Story points - Estimate tasks by relative complexity and effort

2. T-shirt sizing - Estimate tasks by sizes such as XS, S, M, L, and XL based on complexity, uncertainty, and effort

3. Planning Poker - Each team member privately estimates the task, then all estimates are revealed and discussed simultaneously

4. Top-down estimation - Estimate the entire project using expert judgment or historical data, then divide the total effort into smaller pieces of work

5. Bottom-up estimation - Divide the work into granular tasks, estimate each task separately, and add the estimates to obtain the total

6. PERT - Estimate work using optimistic, pessimistic, and most likely durations

Expected duration: (O + 4M + P) / 6
    `,
    tag: '16 Estimations',
    list: true,
  },
  {
    title: 'Estimating when requirements are unknown',
    answer: `Use a short timebox, such as a sprint or half sprint, to investigate unknowns and deliver a spike or prototype. Avoid a false, precise estimate; use optimistic, most likely, and pessimistic values with a three-point estimate. Compare the work with previous experience to use analogous estimation.`,
    tag: '16 Estimations',
  },
  {
    title: 'What to do when estimates are inaccurate?',
    answer: `
1. Raise the problem immediately and transparently

2. Provide honest estimates and explain when additional budget or time is needed

3. Remove blockers and clarify unclear requirements

4. Do not sacrifice quality to recover the estimate; continue required testing, code review, and deployment processes
    `,
    tag: '16 Estimations',
    list: true,
  },
];

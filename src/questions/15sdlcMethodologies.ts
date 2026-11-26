import type { IQuestion } from '../types/IQuestion';

export const questions15: Omit<IQuestion, 'id'>[] = [
  {
    title: 'What is SDLC?',
    answer: `It is a structured, step-by-step process used by development teams to design, build, test, deploy, and maintain software.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'SDLC models',
    answer: `
1. Predictive (Plan-Driven / Waterfall) - Everything is planned and locked down upfront before implementation

2. Iterative (Refinement-Driven) - The project builds the product through repeated cycles of development. Each cycle (iteration) produces a refined, working version of the entire product, improving quality

3. Adaptive (Agile / Change-Driven) - Built on the assumption that requirements cannot be locked early and will constantly evolve. Work is broken down into short time-boxed iterations or sprints (typically 1 to 4 weeks), combining both iterative refinement and incremental delivery.
    `,
    tag: '15 SDLC Methodologies',
    list: true,
  },
  {
    title: 'SDLC Waterfall model',
    answer: `
The Waterfall model is a linear, sequential approach to the Software Development Life Cycle (SDLC) where each phase must be completely finished before the next phase can begin.

1. Requirements Analysis & Definition

2. System & Software Design

3. Implementation (Coding)

4. Verification & Testing

5. Deployment (Operation)

6. Maintenance
    `,
    tag: '15 SDLC Methodologies',
    list: true,
  },
  {
    title: 'Waterfall pros and cons',
    answer: `Waterfall offers high predictability and thorough documentation but lacks flexibility when requirements change.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'What is agile in SDLC?',
    answer: `The Agile Software Development Life Cycle (SDLC) is an iterative and incremental approach to building software. Instead of completing a massive project all at once, Agile breaks work down into small, manageable pieces called iterations or sprints, typically lasting 2 to 4 weeks. It includes frameworks like Scrum and Kanban. Agile is a philosophy that makes the SDLC as flexible as possible.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Agile pros and cons',
    answer: `Agile provides flexibility and adaptability to changes, plus faster value delivery. However, it has less predictable timelines and budgets.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Scrum',
    answer: `Scrum is an agile framework where cross-functional teams deliver work in short sprints (1-4 weeks). It relies on transparency, inspection, and adaptation.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Scrum roles',
    answer: `
1. Product owner - Owns the product and manages the backlog and prioritization

2. Scrum master - Coaches the team in Scrum practices, helps remove blockers, and monitors progress

3. Developers - Build the product
    `,
    tag: '15 SDLC Methodologies',
    list: true,
  },
  {
    title: 'Scrum Ceremonies (events)',
    answer: `
1. Sprint - The time frame (1-4 weeks) that contains the other Scrum events

2. Sprint planning - Sets the sprint goal and selects backlog items to implement

3. Daily scrum (sync) - A short session where team members share progress and updates

4. Sprint review - Happens at the sprint end to review completed work and gather feedback

5. Sprint retrospective - A session where team members identify process improvements

6. Backlog refinement - A session to clarify, break down, and estimate backlog items
    `,
    tag: '15 SDLC Methodologies',
    list: true,
  },
  {
    title: 'What to do when sprint scope grows?',
    answer: `New tasks that were not in the original sprint scope do not have to be implemented. Only the Product Owner is responsible for deciding which tasks enter the sprint.

Delegate tasks according to ownership, primarily to the most experienced developer in that area or to the developer who implemented the related feature.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Scrum teams',
    answer: `Scrum teams must be cross-functional by definition. The team should be able to deliver a usable product without relying on specialists outside the team.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Scrum sprint length',
    answer: `1-4 weeks.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Grooming sessions explained',
    answer: `Grooming sessions are meetings during which the team refines backlog requirements, acceptance criteria, implementation techniques, and estimations.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Kanban',
    answer: `Kanban is an Agile SDLC method that manages work through continuous flow rather than fixed-length sprints. It uses a visual board to monitor work progress and tasks. It is commonly used when teams have a continuous flow of work and frequently shifting priorities.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Kanban pros and cons',
    answer: `Kanban offers flexibility because teams can pull new work and change priorities without a strict sprint capacity.

It has weaker sprint structure and deadlines, and requires strong team discipline and reliance on team flow.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Kanban metrics',
    answer: `
1. WIP - The number of work items in an “In Progress” status. Limiting WIP prevents overload

2. Throughput (Delivery Rate) - The number of work items completed within a timeframe

3. Cycle time - The active time from the beginning of a work item until completion. It measures working pace and efficiency

4. Lead time - The time from a work item being requested until it is ready to implement. It measures customer responsiveness

5. Work item age - The time from when a work item was created until it is ready to be worked on. It indicates the risk of getting stuck
    `,
    tag: '15 SDLC Methodologies',
    list: true,
  },
  {
    title: 'User story DoR',
    answer: `Definition of Ready is an entry checklist that must be satisfied before a team starts working on a story. It means the story is clear and ready for development without blockers.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'User story DoD',
    answer: `Definition of Done is the completion checklist for a story. It means the acceptance criteria are implemented, the work is properly tested, and the story is ready to ship.`,
    tag: '15 SDLC Methodologies',
  },
  {
    title: 'Extreme Programming',
    answer: `Extreme Programming is a lightweight, people-focused Agile software development methodology for small or medium teams. It works best when teams handle very frequently changing requirements.`,
    tag: '15 SDLC Methodologies',
  },
];

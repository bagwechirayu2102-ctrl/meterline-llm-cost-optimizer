\# Meterline – Project Retrospective



\## 1. What was the biggest technical challenge you faced?



The biggest technical challenge while building Meterline was designing the cost calculation and optimization logic so that it could handle different LLM providers, models, and workload requirements.



Each workload has different characteristics, including monthly request volume, input tokens, output tokens, task type, quality requirements, repeated prompt prefixes, and requests that can wait up to 24 hours. Bringing these inputs together required careful planning and implementation.



Another challenge was organizing the application into reusable TypeScript modules. Separating pricing data, workload types, cost calculations, optimization logic, and the user interface made the project easier to maintain and test.



Testing was also important. I used Vitest to write automated tests for the calculator, optimizer, optimization strategies, and combined optimizer. This helped identify issues and verify that the implemented functions behaved as expected.



I also encountered an ESLint error involving React state updates inside a `useEffect` hook. I had to revise the local-storage restoration logic to resolve it while preserving workload persistence.



This experience taught me that building a useful application involves more than creating an attractive interface. The underlying calculations, data validation, testing, and maintainability are equally important.



\## 2. What went particularly well during development?



One thing that went particularly well was establishing a working foundation for Meterline and building the main workload estimation experience.



I successfully created a Next.js application using React and TypeScript. The application includes a workload input interface where users can enter their monthly requests, input and output token volumes, task types, quality requirements, repeated-prefix percentages, and requests that can wait up to 24 hours.



I also implemented local-storage persistence so that workload information can be restored after refreshing the page.



Another positive outcome was separating important application logic into different modules instead of keeping everything inside one large component. This improved code organization and made individual functions easier to test.



Automated testing was another achievement. The project currently has 25 passing tests across four test files. ESLint also runs successfully after resolving the React effect issue.



I initialized Git, created a public GitHub repository, and pushed the project to GitHub. I also prepared the documentation files and a GitHub Actions workflow for automated checks.



Overall, having a working application, organized code, automated tests, and a public repository provided a solid foundation for further development.



\## 3. What would you do differently if you started again?



If I started Meterline again, I would spend more time planning the complete application architecture and validating the requirements before starting implementation.



I would begin by breaking the assignment into smaller milestones covering workload input, pricing data, cost calculations, optimization strategies, results, lead capture, and shareable reports. This would make it easier to identify dependencies and avoid leaving major requirements until the final stages.



I would also prioritize pricing research much earlier. LLM providers have different pricing structures, caching rules, model capabilities, and batch-processing conditions. Instead of treating every optimization as a general percentage reduction, I would establish provider-specific rules and verify the official pricing information before implementing the calculations.



I would introduce stronger validation for workload inputs, especially percentages, token counts, and request volumes. I would also design the optimization engine around explicit eligibility rules to prevent overlapping savings from being counted more than once.



Another improvement would be creating the testing strategy alongside the implementation rather than after completing individual features.



Finally, I would deploy a basic working version earlier. This would provide more time to identify deployment problems, check mobile responsiveness, and improve the actual user experience.



These changes would make the development process more structured, predictable, and reliable.



\## 4. What did you learn from building Meterline?



Building Meterline helped me understand how multiple technologies work together in a practical web development project.



I gained experience with Next.js, React, TypeScript, and Tailwind CSS. I learned how to organize application code into reusable modules, manage React state, create interactive forms, and persist information using browser local storage.



I also developed a better understanding of how to structure a calculation engine independently from the user interface. This is important because business logic should be testable without depending on the visual components of an application.



Working with Vitest introduced me to automated testing. I learned how tests can verify calculations, optimization behaviour, and error-handling scenarios. Resolving ESLint issues also helped me understand the importance of following React best practices.



Git and GitHub were another important part of the experience. I initialized a repository, configured Git, created a public project repository, and pushed my work.



Most importantly, I learned that an application involving AI does not necessarily need AI for every operation. Cost calculations should use deterministic logic, while an LLM can be reserved for tasks such as understanding plain-English workload descriptions.



This project improved my confidence in building a practical application and showed me the importance of documentation, testing, maintainability, and honest technical limitations.



\## 5. What would you build or improve next?



My next priority would be completing the remaining major requirements and making Meterline more suitable for real-world use.



First, I would expand the model catalogue to include flagship, mid-tier, and smallest models for all required providers. I would verify every model's pricing against official provider documentation and update the pricing sources accordingly.



Second, I would improve the optimization engine by implementing provider-specific caching and batch pricing, validating model eligibility for routing, and ensuring that multiple optimization strategies do not count the same savings twice.



I would also implement the plain-English workload intake feature using a server-side LLM integration with structured output validation and a manual-entry fallback. The LLM should only interpret workload descriptions; the actual cost calculations should remain deterministic.



Another major improvement would be adding backend lead capture with secure data handling, rate limiting, and transactional email. I would also implement public shareable reports that exclude private customer information.



Finally, I would improve the results dashboard with clearer model comparisons, savings visualizations, and explanations of each recommendation. I would deploy the application and evaluate its Lighthouse performance, accessibility, and best-practice scores.



My long-term goal is to turn Meterline into a reliable tool that helps developers and businesses understand their LLM expenses and make better cost optimization decisions.


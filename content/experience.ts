export type ExperienceSignal = 'red' | 'amber' | 'green'

export type ExperienceDate = {
  year: number
  month?: number
}

export type ExperienceRole = {
  title: string
  start: ExperienceDate
  end: ExperienceDate | null
}

export type ExperienceCompany = {
  name: string
  sector: string
  signal: ExperienceSignal
  start: ExperienceDate
  end: ExperienceDate | null
  duration: {
    years: number
    months: number
  }
  highlights: string[]
  roles: ExperienceRole[]
}

export const experienceSectionContent = {
  eyebrow: 'Experience / engineering journey',
  heading: 'What does tuning engines and creating software have in common?',
  introduction:
    `I\'ve developed strong fundamentals and a systems mindset from thinking about how components work together. 
    The goal whether it\'s been engines or software has always been the same - make it correct / performant / reliable / high quality.`,
}

export const experienceCompanies: ExperienceCompany[] = [
  {
    name: 'Softwire',
    sector: 'Software Engineering',
    signal: 'green',
    start: { year: 2021, month: 1 },
    end: null,
    duration: { years: 5, months: 7 },
    highlights: [
      `Tech-led a logging centralisation initiative for a UK government service with 23m+ users. Quickly developed SRE and Cribl SIEM tool knowledge 
      to define the technical strategy for a team of 6, outlining epics and tickets. Engineered the solution in AWS using Terraform / Cloudformation 
      and Cribl. Designed the log ingestion mechanism, delivered a solution for backpressure resilience, investigated and made performance
      optimisations, enabling a log throughput of 3TB to be reliably processed daily within 8 months.`,

      `Devised a web application for an internal company festival with 400+ attendees in one week. Interviewed the events team and gathered stakeholder 
      requirements, and then defined a delivery plan of features including consideration of any dependencies and sequencing. Used Copilot agentic AI in 
      VS Code to create and review parts of a prototype, presenting it to the Operations Director to gain buy-in and set the MVP direction for the event.`,

      `Architected new backend capabilities for a UK health & leisure app with 500k+ users. Self-explored and ruled out solution options for implementing a
      control on the abuse of membership card downloads. Devised backend logic for enforcing the control in Java while allowing legitimate usage and resets.
      Also designed a system in Java backend to enable secure document uploads for membership cancellations and suspensions integrating with Azure, and 
      automatically attach the documents to Puzzel customer service tickets, enabling a reduction in processing time from 2 days to 1 hour and minimise PII 
      risks.`,

      `Owned three workstreams for performing vehicle searches, vehicle updates and policy creations in a full-stack staff portal for a UK roadside assistance 
      firm against tight contractual deadlines. Devised the required complex microservice orchestration for the workstreams and documenting the approach using
      sequence and flow diagrams with Mermaid. Established the testing strategy outlining a comprehensive list of cases and data requirements. Demonstrated 
      complex operational journeys to key stakeholders and mentored 3 junior engineers during delivery which was completed within 6 months, meeting contractual 
      obligations and operational needs.`,

      `Delivered full-stack engineering across UK government voting services. Worked with content designers to implement frontend pages, designed and added
      endpoints to the existing API, and created a DynamoDB schema with secondary indexes and unique constraints. Set up load-tests simulating 600k users and 
      integrated the Qlik analytics tool which required creation of a DynamoDB-to-PostgreSQL pipeline, creating a dashboard with key metrics to deliver 
      fault-free services to internal standards.`,

      `Implemented a full-stack feature to automate the retrieval of energy meter numbers in a four-week engagement. Quickly picked up TypeScript / React on
      the frontend, and Python / FastAPI on the backend where I integrated the ECOES API, alongside existing AWS skills to streamline the process effecting 
      100k annual applications.`,

      `Re-platformed two UK government services that manage 100k’s of residences annually onto AWS from PaaS. Devised a delivery plan with sequencing and
      critical path, setup infrastructure and load tests, experimented with and implemented Paketo to minimise vulnerability maintenance, wrote script and 
      comprehensive plans to migrate S3 and PostgreSQL data and ran knowledge-sharing and pairing sessions, successfully migrating services to hard deadlines 
      with zero downtime thereafter.`,

      `Played a key role in migrating one UK government service and led the end-to-end migration of a second from a PaaS to AWS. Containerised 
      applications using Docker and Paketo Buildpacks, provisioned AWS infrastructure, configured CloudFront and CI/CD pipelines, and implemented 
      security scanning and performance testing. Applied lessons from first migration to define the second’s delivery strategy, including PostgreSQL 
      migration and rollback planning. Delivered client upskilling and technical-knowledge sharing sessions.`,

      `Developed frontends using Typescript/React and middleware proof-of-concept using C#/.NET for high-profile UK pet insurance brands. Built interactive 
      reusable components using styled-components and user journeys, recommended improvements for client-facing interfaces, and rapidly implemented middleware, 
      improving sales conversions and cost reduction possibilities. Also ran knowledge-sharing session on 3rd-part cookies and integrating Buyapowa.`,
    ],
    roles: [
      {
        title: 'Lead Consultant Software Engineer',
        start: { year: 2026 },
        end: null,
      },
      {
        title: 'Senior Consultant Software Engineer',
        start: { year: 2024 },
        end: { year: 2026 },
      },
      {
        title: 'Consultant Software Engineer',
        start: { year: 2021 },
        end: { year: 2024 },
      },
    ],
  },
  {
    name: 'Mercedes AMG High Performance Powertrains',
    sector: 'Formula 1',
    signal: 'amber',
    start: { year: 2017, month: 1 },
    end: { year: 2019, month: 6 },
    duration: { years: 2, months: 5 },
    highlights: [
      `Developed tool to automate the processing of engine test data while testing and developing engines in a dual-skilled role. Self-taught MATLAB and wrote 
      a procedural program to analyse up to 100 GB of data and output a standardised PDF report on performance-limited laptop hardware. The program could be run
      overnight to process a full day of test data from the dynamometers / vehicles / test tracks. It utilised the Matlab MDF reader, placed raw data into
      timetabbles, synchronised the data, internalised it and performaed min/mean/max, histograms and heat maps, collating it all into a PDF report with a
      programmatically standardised structure. Processed data could also be stitched together with another script into a full report cover an engine's lifetime 
      or over a period of interest, saving hours of manual processing time each time, as well as upfront compute costs from requiring a high-performance cluster.`,

      `Standardised F1 engine test setup and workflow, by developing VBA macros to integrate with the engine control unit API to configure the software and
      calibrations, and automate manual setup steps such as configuring test parameters, setting up the test environment and initializing data acquisition,
      improving setup speed and reducing costly human errors that could invalidate tests and wear out hardware effecting overall development progress.`,

      `Analysed real-time and post-test F1 engine data. Used strong fundamentals, systems-thinking and attention to detail to identify and diagnose faults, 
      collaborated cross-functionally on issues and rapidly wrote prognosis reports to Engineering Heads, enabling strategic hardware decision-making to win 
      two world championships.`,
    ],
    roles: [
      {
        title: 'AMG One Performance Development Engineer',
        start: { year: 2019 },
        end: { year: 2019 },
      },
      {
        title: 'Power Unit Validation Engineer',
        start: { year: 2017 },
        end: { year: 2018 },
      },
    ],
  },
  {
    name: 'Jaguar Land Rover',
    sector: 'Automotive',
    signal: 'red',
    start: { year: 2013, month: 1 },
    end: { year: 2017, month: 1 },
    duration: { years: 4, months: 0 },
    highlights: [
      `Delivered the base engine calibration for advanced prototype engine, by devising a novel strategy through Design of Experiments to automate and model engine 
      behaviour for more efficient and effective engine optimisation, and presented findings to engineers on approach to improve departmental approaches. The
      approach used manifold pressure as a load control variable to efficiently map engine performance across different operating conditions while being able to
      populate the data points required for the air model generation.`,

      `Completed 3-month rotations across the business to broaden technical and commercial understanding, including a stint in Global Public Relations where I 
      orchestrated a video film of an armoured Range Rover, and helped deliver a drive event to journalists in Barcelona.`,
    ],
    roles: [
      {
        title: 'Engine Calibration Engineer',
        start: { year: 2015 },
        end: { year: 2017 },
      },
      {
        title: 'Graduate Product Development Engineer',
        start: { year: 2013 },
        end: { year: 2015 },
      },

    ],
  },
]

---
layout: "../layouts/Markdown.astro"
title: "Data Preparation"
---

I began my journey into data science as a data engineer, so this is an area where I have extensive expertise. Data preparation and data tracking are some of the most complex, time consuming, and critical aspects of machine learning. Obviously, model training is highly dependent on data, and data quality is critical for the production of effective models.

Models are trained on historical data. It may be the case that historical data is in a different format than the data that will be used for live scoring. It is also not uncommon for historical data to come from multiple different sources. Organizations may have gone through system conversions or mergers that result in historical data with different formats, etc. All of these types of issues have to be dealt with.

It is not uncommon for machine learning projects to begin with an individual data scientist pulling their own data from various systems to build a dataset that can be used for modeling. This type of approach can be okay for developing a proof of concept or for learning exercises, but when it comes to on-going machine learning development a much more systematic and managed approach is essential.

Traceability and repeatability are critically important when preparing data for machine learning. Data transformations can become very complex and it is important for everyone involved to be able to understand exactly how each feature of the data was produced. Any features that become part of a model also need to be implemented in a production scoring environment in exactly the same way that they were produced in the training environment. This can be particularly challenging when the data sources for live scoring are not the same as the data sources used for training.

At Pie Insurance I designed and implemented a model training dataset pipeline that took data from the data warehouse and third-party sources to a final modeling dataset that was fully ready for training. I developed the pipeline using Python with [Hamilton](https://hamilton.apache.org/) and implemented it using GitHub Actions and Airflow.

The pipeline handled everything from the denormalization of relational policy data, to on-leveling via extension of exposure, to trending and developing, to the appending of third-party data, and the engineering of all features and targets to be used for modeling. So, all that any data scientist on our team had to do was simply consume the final dataset and begin feature selection and model training.

![Diagram of the modeling dataset pipeline, from source data through each processing step to the final training dataset](../images/pipeline.png)

The pipeline has a modular design that produces output at multiple steps throughout the process, all of which are catalogued and documented along the way, with reports on the output of each step. The pipeline also produces a final set of reports and summarizes the results of all the steps. A pipeline like this makes it possible to understand exactly how a dataset was built and to re-build the dataset at any point. If, for example, someone wanted to add a new set of features to a dataset they were using on a project, those new features could be implemented in the pipeline and the data could then be re-processed starting at the Feature Engineering step, using all of the exact same data that was used to build the prior dataset. This ensures that nothing in the data changes inadvertently, which is essential for machine learning.

This also makes it possible to go back at any time to develop or evaluate new models using the same data as prior models, so that true performance comparisons can be made, even if the new models require features that didn’t exist in the original dataset or require the incorporation of new data sources. When running experiments, it is often necessary to make discrete changes to the data.

With these types of machine learning projects, it is not uncommon for questions to come up about exactly what rate-plan the data was on-leveled to, exactly how the loss development was done, which set of trend factors was used, how excess losses were capped and handled, etc. When a data science team is continuously designing experiments and developing hundreds or thousands of models, keeping track of all of this can become quite challenging, which is exactly why pipelines like this are an essential best practice.

// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-three-papers-have-been-accepted-to-icpr-24",
          title: 'Three papers have been accepted to ICPR’24.',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-real-time-scheduling-for-multi-object-tracking-tasks-in-regions-with-different-criticalities-has-been-accepted-to-jsa",
          title: 'A paper entitled “Real-Time Scheduling for Multi-Object Tracking Tasks in Regions with Different...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-banktweak-adversarial-attack-against-multi-object-trackers-by-manipulating-feature-banks-has-been-accepted-to-ijcai-25",
          title: 'A paper entitled “BankTweak: Adversarial Attack against Multi-Object Trackers by Manipulating Feature Banks”...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-cf-detr-coarse-to-fine-transformer-for-real-time-object-detection-has-been-accepted-to-rtss-25",
          title: 'A paper entitled “CF-DETR: Coarse-to-Fine Transformer for Real-Time Object Detection” has been accepted...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-timestep-compressed-attack-on-spiking-neural-networks-through-timestep-level-backpropagation-has-been-accepted-to-aaai-26",
          title: 'A paper entitled “Timestep-Compressed Attack on Spiking Neural Networks through Timestep-Level Backpropagation” has...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-adaptive-spiking-neural-networks-for-real-time-multi-object-detection-tasks-has-been-accepted-to-dac-26",
          title: 'A paper entitled “Adaptive Spiking Neural Networks for Real-Time Multi-Object Detection Tasks” has...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-agentmerge-topology-agnostic-role-merging-for-token-efficient-llm-based-multi-agent-systems-has-been-accepted-to-aaai-27",
          title: 'A paper entitled “AgentMerge: Topology-Agnostic Role Merging for Token-Efficient LLM-based Multi-Agent Systems” has...',
          description: "",
          section: "News",},{id: "news-a-paper-entitled-potential-time-dual-representations-for-ttfs-transformer-conversion-has-been-accepted-to-iclr-27",
          title: 'A paper entitled “Potential–Time Dual Representations for TTFS Transformer Conversion” has been accepted...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

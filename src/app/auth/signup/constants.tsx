// src/app/signup/constants.ts

import Download from "../../../../public/download";
import Tv from "../../../../public/tv";
import Everywhere from "../../../../public/everywhere";
import ForKids from "../../../../public/forKids";

export const accordionSections = [
  {
    id: "what-is-WebFlix",
    title: "What is WebFlix?",
    content: (
      <>
        WebFlix is a streaming service that offers a wide variety of
        award-winning TV shows, movies, anime, documentaries, and more on
        thousands of internet-connected devices.
        <br />
        <br />
        You can watch as much as you want, whenever you want without a single
        commercial – all for one low monthly price. There is always something
        new to discover and new TV shows and movies are added every week!
      </>
    ),
  },
  {
    id: "how-much-cost",
    title: "How much does WebFlix cost?",
    content: (
      <>
        Watch WebFlix on your smartphone, tablet, Smart TV, laptop, or streaming
        device, all for one fixed monthly fee. Plans range from Rs 250 to Rs
        1,100 a month. No extra costs, no contracts.
      </>
    ),
  },
  {
    id: "where-to-watch",
    title: "Where can I watch?",
    content: (
      <>
        Watch WebFlix on your smartphone, tablet, Smart TV, laptop, or streaming
        device. Unlimited shows and movies, one fixed monthly fee.
      </>
    ),
  },
  {
    id: "how-to-cancel",
    title: "How do I cancel?",
    content: (
      <>
        WebFlix is flexible. There are no pesky contracts and no commitments.
        You can easily cancel your account online in two clicks. There are no
        cancellation fees – start or stop your account anytime.
      </>
    ),
  },
  {
    id: "what-to-watch",
    title: "What can I watch on WebFlix?",
    content: (
      <>
        WebFlix has an extensive library of feature films, documentaries, TV
        shows, anime, award-winning WebFlix originals, and more. Watch as much
        as you want, anytime you want.
      </>
    ),
  },
  {
    id: "kids-mode",
    title: "Is WebFlix good for Kids?",
    content: (
      <>
        The WebFlix Kids experience is included in your membership to give
        parents control while kids enjoy family-friendly TV shows and movies in
        their own space.
        <br />
        <br />
        Kids profiles come with PIN-protected parental controls that let you
        restrict the maturity rating of content kids can watch and block
        specific titles you don’t want kids to see.
      </>
    ),
  },
];

export const reasonsObject = [
  {
    id: 1,
    icon: Download,
    title: "Enjoy on your TV",
    details:
      "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
  },
  {
    id: 2,
    icon: Tv,
    title: "Download your shows to watch offline",
    details: "Save your favorites easily and always have something to watch.",
  },
  {
    id: 3,
    icon: Everywhere,
    title: "Watch everywhere",
    details:
      "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
  },
  {
    id: 4,
    icon: ForKids,
    title: "Create profiles for kids",
    details:
      "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
  },
];

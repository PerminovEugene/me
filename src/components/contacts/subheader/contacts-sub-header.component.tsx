"use client";

import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { LinkPane, PaneLink } from "@/components/header/link-pane.component";

/**
 * Everything that reaches me without the form. Same marks as the status bar,
 * so a channel looks the same wherever it appears on the site.
 */
export const contactChannels: PaneLink[] = [
  {
    href: "mailto:perminov.eugene@gmail.com",
    text: "Email",
    marker: <MdOutlineEmail size={13} />,
    label: "Email perminov.eugene@gmail.com",
  },
  {
    href: "https://github.com/PerminovEugene",
    text: "GitHub",
    marker: <FaGithub size={12} />,
    label: "GitHub profile",
  },
  {
    href: "https://www.linkedin.com/in/Eugene-Perminov/",
    text: "LinkedIn",
    marker: <FaLinkedinIn size={12} />,
    label: "LinkedIn profile",
  },
];

const ContactsSubHeader = () => (
  <LinkPane title="Channels" links={contactChannels} />
);

export default ContactsSubHeader;

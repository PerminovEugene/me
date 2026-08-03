import { FaLinkedin, FaGithub, FaSitemap } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";
import { ReactNode } from "react";

type LinkProps = {
  address: string;
  text: string;
};

/**
 * One contact row. The label is a long unbreakable-looking URL, so it is
 * allowed to wrap and the row is allowed to shrink — otherwise the three
 * columns of the header push the whole document past the viewport.
 */
const ContactLink = ({
  href,
  icon,
  text,
  external,
}: {
  href: string;
  icon: ReactNode;
  text: string;
  external?: boolean;
}) => (
  <a
    href={href}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className="flex min-w-0 items-center space-x-1 font-semibold text-blue-500"
  >
    <span className="shrink-0">{icon}</span>
    <span className="min-w-0 break-words">{text}</span>
  </a>
);

export const ContactPhone = ({ phone }: { phone: string }) => (
  <ContactLink
    href={`tel:${phone}`}
    icon={<FaPhone className="text-md" />}
    text={phone}
  />
);

export const ContactEmail = ({ address }: { address: string }) => (
  <ContactLink
    href={`mailto:${address}`}
    icon={<MdOutlineEmail className="text-md" />}
    text={address}
  />
);

export const ContactGit = ({ address, text }: LinkProps) => (
  <ContactLink
    href={address}
    icon={<FaGithub className="text-md" />}
    text={text}
    external
  />
);

export const ContactLinkedin = ({ address, text }: LinkProps) => (
  <ContactLink
    href={address}
    icon={<FaLinkedin className="text-md" />}
    text={text}
    external
  />
);

export const ContactWebsite = ({ address, text }: LinkProps) => (
  <ContactLink
    href={address}
    icon={<FaSitemap className="text-md" />}
    text={text}
    external
  />
);

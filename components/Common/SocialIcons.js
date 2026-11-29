const SocialIcons = ({ items }) => {
  return items.map(({ name, href, icon: Icon }) => (
    <a
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className="hover:text-[var(--secondary-color)]"
    >
      <Icon className="w-6 h-6" aria-hidden="true" />
    </a>
  ));
};

export default SocialIcons;

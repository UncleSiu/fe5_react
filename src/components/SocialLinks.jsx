import {socialLinks} from "../data";
const SocialLinks = () => {
  return (
    <>
    {socialLinks.map((socialLink) => {  
      return (
        <li key={socialLink.id}>
            <a href={socialLink.href} 
              target="_blank" 
              className="socialLink.nav-icon"
              rel="noreferrer">
                <i className={socialLink.icon}>
                    {/* <SocialLinks /> */}
                </i>
            </a>
        </li>
      );
    })};
    </>
  );
};

export default SocialLinks;
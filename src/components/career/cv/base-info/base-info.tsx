import {
  ContactEmail,
  ContactGit,
  ContactLinkedin,
  ContactPhone,
  ContactWebsite,
} from "./contacts";

const BaseInfo = () => {
  return (
    <div className="text-center">
      <h1 className="mb-1 px-2 pt-2 text-4xl font-bold text-black">
        Evgenii Perminov
      </h1>
      <p className="mb-2 text-lg font-bold text-green-600">
        Principal Software Engineer
      </p>
      {/* Three columns of contacts. Each may shrink, so the long profile URLs
          never push the sheet wider than the paper. */}
      <div className="mb-2 flex flex-row justify-center gap-x-8 border-y-4 border-gray-300 p-2 text-sm">
        <div className="min-w-0">
          <ContactGit
            address="https://github.com/PerminovEugene"
            text="github.com/PerminovEugene"
          />
          <ContactLinkedin
            address="https://linkedin.com/in/Eugene-Perminov"
            text="linkedin.com/in/Eugene-Perminov"
          />
        </div>
        <div className="min-w-0">
          <ContactPhone phone="+372-5368-5244" />
          <ContactEmail address="perminov.eugene@gmail.com" />
        </div>
        <div className="min-w-0">
          <ContactWebsite
            address="https://www.evgeniiperminov.dev"
            text="evgeniiperminov.dev"
          />
          <ContactWebsite
            address="https://dev.to/evgeniiperminov"
            text="dev.to/evgeniiperminov"
          />
        </div>
      </div>
    </div>
  );
};

export default BaseInfo;

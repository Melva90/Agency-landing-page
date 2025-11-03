"use client";



const tags = [
  "Blockchain Marketing",
  "Decentralized Finance",
  "NFT Campaigns",
  "Token Launch Strategies",
  "Web3 Development",
  "Cryptocurrency Exchanges",
  "Smart Contract Audits",
  "Community Building",
];

const MovingTagRow = () => {
  return (
    <div className="overflow-hidden w-full mb-30">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...tags, ...tags].map((tag, index) => (
          <span
            key={index}
            className={`font-host px-6 py-2 border border-[var(--color-border-1)] rounded-full text-sm sm:text-base font-medium text-(--color-dark-3) bg-white mx-2`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MovingTagRow;


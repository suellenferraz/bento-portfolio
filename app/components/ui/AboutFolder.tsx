type AboutFolderProps = {
  tabLabel: string;
  intro: string;
  name: { first: string; last: string };
  tagline: string;
  photo: { src: string; alt: string };
};

export function AboutFolder({ tabLabel, intro, name, tagline, photo }: AboutFolderProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="relative flex h-14">
        <img src="/images/icons/aba-pasta.svg" width={196} height={56} alt="" />
        <div className="flex-1 rounded-tr-tab border-t-[1.333px] border-r-[1.333px] border-ink" />
        <div className="absolute top-1 left-0 flex items-center gap-3">
          <img src="/images/icons/code.svg" width={30} height={20} alt="" />
          <span data-sk className="text-caption font-medium md:text-label">
            {tabLabel}
          </span>
        </div>
      </div>

      <div className="relative flex flex-col rounded-b-tab border-x-[1.333px] border-b-[1.333px] border-ink px-5 pt-[56.67px] pb-5 md:min-h-[648px] md:justify-end md:px-8 md:pt-0 md:pb-[30.3px]">
        <div className="relative mx-auto size-[190px] md:absolute md:inset-0 md:mx-0 md:size-auto">
          <img
            src="/images/blob-contorno.svg"
            width={268.01}
            height={273.509}
            alt=""
            className="absolute top-[7.33px] left-0 size-[176px] md:top-[60.05px] md:right-[36.18px] md:left-auto md:h-[273.509px] md:w-[268.01px]"
          />
          <div
            data-sk
            className="absolute top-[17.33px] left-0 h-[165px] w-[201px] overflow-hidden [mask-image:url(/images/blob-mascara.svg)] [mask-position:-14px_-102px] [mask-repeat:no-repeat] [mask-size:271.765px_271.765px] md:top-[82px] md:right-[-1.55px] md:left-auto md:h-[257px] md:w-[314px] md:[mask-position:40px_-10.18px]"
          >
            <img
              src={photo.src}
              width={314}
              height={314}
              alt={photo.alt}
              fetchPriority="high"
              className="absolute top-[-5px] left-0 w-full max-w-none md:top-[-7.79px]"
            />
          </div>
        </div>

        <p data-sk className="relative mt-4.5 text-intro md:mt-0">
          {intro}
        </p>
        <h1
          data-sk
          className="relative mt-0.5 pb-[0.5px] text-name leading-[0.86] md:mt-[5.3px] md:leading-[0.92]"
        >
          {name.first} <br />
          {name.last}
        </h1>
        <p
          data-sk
          className="relative mt-3.5 max-w-[400px] text-caption text-text-3 md:mt-[15.6px] md:text-body-lg"
        >
          {tagline}
        </p>
      </div>
    </div>
  );
}

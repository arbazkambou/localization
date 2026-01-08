import PrimaryButton from "../buttons/PrimaryButton";

type PropsType = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

function FAQSection({ title, description, children }: PropsType) {
  return (
    <section className="container mt-16 bg-background">
      <div className="flex flex-col items-center justify-center gap-6 xl:flex-row xl:justify-between">
        <div className="w-full">
          <div className=" items-center justify-between w-full">
            <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
              {title}
            </h2>
            {/* <PrimaryButton href="/help-center" variant="link">
              Get Support
            </PrimaryButton> */}
          </div>

          <p className="mt-[1.2rem] text-center text-body-sm text-muted-foreground md:text-body-md xl:text-start">
            {description
              ? description
              : "Find quick answers to common queries."}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default FAQSection;

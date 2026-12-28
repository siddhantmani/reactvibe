"use client"

import OnboardingChecklist, { defaultSteps } from './OnboardingChecklist'

function OnboardingChecklistPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <OnboardingChecklist
                title="Get started"                 // Card title
                icon={undefined}                    // Optional icon before the title
                steps={defaultSteps}                // Steps: { id, title, description?, done?, actionLabel?, href? }
                accentColor="#0dd42a"               // Checks, progress bar and focus ring

                // Behaviour
                interactive={true}                  // Click a circle to check or uncheck a step
                showDescription={true}              // Description opens under the next step
                strikeDone={true}                   // Line drawn through finished steps
                defaultActionLabel="Start"          // Button text when a step has no actionLabel

                // Completed state
                completeTitle="You're all set"      // Shown when every step is done
                completeText="Every step is done. Your workspace is ready."
                dismissLabel="Dismiss"              // Button text (only shown when onDismiss is set)

                // Card
                width={380}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, checks drawing and progress filling
                onStepToggle={(step, done) => console.log(step.title, done)}
                onStepAction={(step) => console.log('start', step.title)}
                onComplete={() => console.log('all done')}
                onDismiss={() => console.log('dismiss')}
            />
        </div>
    )
}

export default OnboardingChecklistPreview
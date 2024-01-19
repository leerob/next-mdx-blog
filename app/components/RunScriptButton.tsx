// RunScriptButton.tsx
"use client";
import React, { useState, useEffect } from 'react';
import GarminActivity from "../domain/garmin";

interface ActivityDuration {
  activeCooldownDuration: number;
  restDuration: number;
}

const useUpdatePageData = (
  activityData: GarminActivity[]) => {
    const [totalActiveCooldownDuration, setTotalActiveCooldownDuration] = useState<number>(0);
  const [totalRestDuration, setTotalRestDuration] = useState<number>(0);
  useEffect(() => {
    const updateData = async () => {
      let totalActiveCooldown = 0;
      let totalRest = 0;
      console.log(`Activity data is ${JSON.stringify(activityData, null, 2)}`);
      activityData.forEach((activity) => {
        let activityDurations: { [key: string]: ActivityDuration } = {};

        console.log(`Activity name is ${activity.activityName}`)

        if (activity.activityName === "Work Tracker") {
          if (activity.splitSummaries) {
            let activityActiveCooldownDuration = 0;
            let activityRestDuration = 0;

            activity.splitSummaries.forEach((splitSummary) => {
              console.log(`Split summary is ${splitSummary}`)
              if (splitSummary.splitType === "INTERVAL_ACTIVE" || splitSummary.splitType === "INTERVAL_COOLDOWN") {
                totalActiveCooldown += splitSummary.duration;
                activityActiveCooldownDuration += splitSummary.duration;
              } else if (splitSummary.splitType === "INTERVAL_REST") {
                totalRest += splitSummary.duration;
                activityRestDuration += splitSummary.duration;
              }
            });

            if (activity.activityId !== null) {
              activityDurations[activity.activityId] = {
                activeCooldownDuration: activityActiveCooldownDuration,
                restDuration: activityRestDuration
              };
            }
          }
        }
      });
      console.log(`Total active cooldown: ${totalActiveCooldown}` )
      console.log(`Total rest: ${ totalRest}` )
      setTotalActiveCooldownDuration(totalActiveCooldown);
      setTotalRestDuration(totalRest);
      
    };
    updateData();
  }, [activityData]);
  return { totalActiveCooldownDuration, totalRestDuration };

};


export const RunScriptButton = () => {
  
  const [activityType, setActivityType] = useState<string | null>(null);
  const [activityData, setActivityData] = useState<GarminActivity[]>([]);
  const [activeIntervals, setActiveIntervals] = useState<string[]>([]);
  const [restIntervals, setRestIntervals] = useState<string[]>([]);
  const [selectedActiveInterval, setSelectedActiveInterval] = useState<string | null>(null);
  const [selectedRestInterval, setSelectedRestInterval] = useState<string | null>(null);
  
  const { totalActiveCooldownDuration, totalRestDuration } = useUpdatePageData(activityData);
 const handleButtonClick = async () => {
    try {
      const response = await fetch('/api/runScript', { method: 'POST' });
      const data = await response.json();
      setActivityData(JSON.parse(data.data) as GarminActivity[]);
      
      
    } catch (error) {
      console.error('Failed to run script:', error);
    }
  };

  const handleActivityTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setActivityType(event.target.value);
  };

  const handleActiveIntervalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedActiveInterval(event.target.value);
  };

  const handleRestIntervalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedRestInterval(event.target.value);
  };

  const categorizeActivity = (activity: GarminActivity) => {

  };

  return (
    <div>
      <button onClick={handleButtonClick}>Run Script</button>
      <p>Total active cooldown duration: {totalActiveCooldownDuration}</p>
      <p>Total rest duration: {totalRestDuration}</p>
      {activeIntervals.map((interval, index) => (
        <div key={index}>
          <input type="radio" id={`active-${index}`} name="activeInterval" value={interval} onChange={handleActiveIntervalChange} />
          <label htmlFor={`active-${index}`}>{interval}</label>
        </div>
      ))}
      {restIntervals.map((interval, index) => (
        <div key={index}>
          <input type="radio" id={`rest-${index}`} name="restInterval" value={interval} onChange={handleRestIntervalChange} />
          <label htmlFor={`rest-${index}`}>{interval}</label>
        </div>
      ))}
      {activityData.map((activity) => (
        <div key={activity.activityId}>
          <button onClick={() => categorizeActivity(activity)}>Categorize Activity</button>
        </div>
      ))}
    </div>
  );
};

export default RunScriptButton;
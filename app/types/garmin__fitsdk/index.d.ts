declare module '@garmin/fitsdk' {
  class Stream {
    static fromBuffer(buffer: Uint8Array): Stream;
  }

  class Decoder {
    constructor(stream: Stream);
    static isFIT(stream: Stream): boolean;
    isFIT(): boolean;
    checkIntegrity(): boolean;
    read(): {
      messages: FitMessage;
      errors: any[];
    };
  }

  class Profile {
    // Add profile related types if needed
  }

  class Utils {
    // Add utility types if needed
  }

  interface FitMessage {
    fileIdMesgs: FileIdMesg[];
    fileCreatorMesgs: FileCreatorMesg[];
    eventMesgs: EventMesg[];
    deviceInfoMesgs: DeviceInfoMesg[];
    deviceSettingsMesgs: DeviceSettingsMesg[];
    userProfileMesgs: UserProfileMesg[];
    sportMesgs: SportMesg[];
    trainingSettingsMesgs: TrainingSettingsMesg[];
    zonesTargetMesgs: ZonesTargetMesg[];
    recordMesgs: RecordMesg[];
    lengthMesgs: LengthMesg[];
    lapMesgs: LapMesg[];
    timeInZoneMesgs: TimeInZoneMesg[];
    sessionMesgs: SessionMesg[];
    activityMesgs: ActivityMesg[];
  }

  interface FileIdMesg {
    serialNumber: number;
    timeCreated: string;
    manufacturer: string;
    product: number;
    type: string;
    garminProduct: string;
  }

  interface FileCreatorMesg {
    softwareVersion: number;
  }

  interface EventMesg {
    timestamp: string;
    data: number;
    event: string;
    eventType: string;
    eventGroup: number;
    timerTrigger?: string;
    distanceDurationAlert?: number;
  }

  interface DeviceInfoMesg {
    timestamp: string;
    serialNumber?: number;
    manufacturer?: string;
    product?: number;
    softwareVersion?: number;
    deviceIndex: any;
    sourceType: string;
    garminProduct: any;
    deviceType?: number;
    localDeviceType: any;
  }

  interface DeviceSettingsMesg {
    utcOffset: number;
    timeOffset: number;
    autoActivityDetect: string;
    autosyncMinSteps: number;
    autosyncMinTime: number;
    activeTimeZone: number;
    timeMode: string;
    timeZoneOffset: number;
    backlightMode: string;
    activityTrackerEnabled: number;
    moveAlertEnabled: number;
    dateMode: string;
    displayOrientation: string;
    mountingSide: string;
    bleAutoUploadEnabled: number;
    numberOfScreens: number;
  }

  interface UserProfileMesg {
    wakeTime: number;
    sleepTime: number;
    weight: number;
    userRunningStepLength: number;
    userWalkingStepLength: number;
    gender: string;
    height: number;
    language: string;
    elevSetting: string;
    weightSetting: string;
    restingHeartRate: number;
    hrSetting: string;
    speedSetting: string;
    distSetting: string;
    activityClass: number;
    positionSetting: string;
    temperatureSetting: string;
    heightSetting: string;
  }

  interface SportMesg {
    name: string;
    sport: string;
    subSport: string;
  }

  interface TrainingSettingsMesg {}

  interface ZonesTargetMesg {
    functionalThresholdPower: number;
    hrCalcType: string;
    pwrCalcType: string;
  }

  interface RecordMesg {
    timestamp: string;
    heartRate: number;
  }

  interface LengthMesg {
    timestamp: string;
    startTime: string;
    totalElapsedTime: number;
    totalTimerTime: number;
    messageIndex: number;
    totalStrokes?: number;
    avgSpeed?: number;
    event: string;
    eventType: string;
    swimStroke?: string;
    avgSwimmingCadence?: number;
    lengthType: string;
  }

  interface LapMesg {
    timestamp: string;
    startTime: string;
    totalElapsedTime: number;
    totalTimerTime: number;
    totalDistance: number;
    totalCycles: number;
    enhancedAvgSpeed: number;
    enhancedMaxSpeed: number;
    messageIndex: number;
    totalCalories: number;
    avgSpeed: number;
    maxSpeed: number;
    numLengths: number;
    firstLengthIndex: number;
    avgStrokeDistance: number;
    numActiveLengths: number;
    event: string;
    eventType: string;
    avgHeartRate?: number;
    maxHeartRate?: number;
    avgCadence: number;
    lapTrigger: string;
    sport: string;
    swimStroke?: string;
    subSport: string;
    avgRespirationRate: number;
    maxRespirationRate: number;
    totalStrokes: number;
  }

  interface TimeInZoneMesg {
    timestamp: string;
    timeInHrZone: number[];
    referenceMesg: string;
    referenceIndex: number;
    hrZoneHighBoundary: number[];
    hrCalcType: string;
    maxHeartRate: number;
    restingHeartRate: number;
  }

  interface SessionMesg {
    timestamp: string;
    startTime: string;
    totalElapsedTime: number;
    totalTimerTime: number;
    totalDistance: number;
    totalCycles: number;
    sportProfileName: string;
    enhancedAvgSpeed: number;
    enhancedMaxSpeed: number;
    messageIndex: number;
    totalCalories: number;
    avgSpeed: number;
    maxSpeed: number;
    firstLapIndex: number;
    numLaps: number;
    numLengths: number;
    avgStrokeDistance: number;
    poolLength: number;
    numActiveLengths: number;
    event: string;
    eventType: string;
    sport: string;
    subSport: string;
    avgHeartRate: number;
    maxHeartRate: number;
    avgCadence: number;
    trigger: string;
    poolLengthUnit: string;
    avgRespirationRate: number;
    maxRespirationRate: number;
    minRespirationRate: number;
    totalStrokes: number;
  }

  interface ActivityMesg {
    timestamp: string;
    totalTimerTime: number;
    localTimestamp: number;
    numSessions: number;
    type: string;
    event: string;
    eventType: string;
  }
}

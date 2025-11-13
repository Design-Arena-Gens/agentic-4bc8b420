export const calculateHealthScore = (profile, latestStat) => {
  if (!profile || !latestStat) return 50;

  let score = 50;

  if (latestStat.waterIntake >= 8) score += 10;
  else if (latestStat.waterIntake >= 5) score += 5;

  if (latestStat.sleepHours >= 7) score += 10;
  else if (latestStat.sleepHours >= 5) score += 5;

  if (profile.activityLevel === "moderate" || profile.activityLevel === "active")
    score += 10;
  if (profile.activityLevel === "very_active") score += 15;

  if (Array.isArray(profile.diseases) && profile.diseases.length === 0) {
    score += 5;
  }

  if (latestStat.calories && profile.activityLevel) {
    const targetCalories = {
      sedentary: 1800,
      light: 2000,
      moderate: 2200,
      active: 2400,
      very_active: 2600,
    }[profile.activityLevel];

    if (targetCalories) {
      const difference = Math.abs(latestStat.calories - targetCalories);
      if (difference <= 200) score += 5;
    }
  }

  return Math.max(30, Math.min(score, 100));
};

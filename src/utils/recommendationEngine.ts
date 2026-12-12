import { CourseItem, QualificationLevel } from '../types/educonnect';

export interface RecommendationInput {
  qualification: QualificationLevel;
  stream: string;
  favoriteSubjects: string[];
  interests: string[];
  preferredActivities: string[];
}

export interface EligibilityCheckResult {
  status:
    | 'Eligible'
    | 'Eligible via Lateral Entry'
    | 'Next Stage Pathway'
    | 'Stream Prerequisite Check';
  reason: string;
  isCurrentlyEligible: boolean;
}

export interface CourseRecommendation {
  course: CourseItem;
  interestMatchLevel: 'High Match' | 'Good Match' | 'Exploratory Match';
  interestScore: number; // 0 - 100 percentage score
  subjectPoints: number;
  interestPoints: number;
  activityPoints: number;
  matchedSubjects: string[];
  matchedInterests: string[];
  matchedActivities: string[];
  whyItMatches: string;
  eligibility: EligibilityCheckResult;
}

export const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Accountancy',
  'Economics',
  'Business Studies',
  'History',
  'Political Science',
  'Psychology',
  'Literature',
  'Art & Design',
];

export const INTEREST_OPTIONS = [
  'Problem Solving',
  'Technology & Coding',
  'Engineering & Building',
  'Healthcare & Medicine',
  'Business & Finance',
  'Leadership & Management',
  'Law & Justice',
  'Creative Design',
  'Helping People',
  'Nature & Sustainability',
  'Scientific Research',
  'Writing & Communication',
  'Data & Numbers',
  'Hands-on Craft & Field Work',
];

export const ACTIVITY_OPTIONS = [
  'Building software or digital tools',
  'Solving math and logic puzzles',
  'Conducting lab experiments',
  'Sketching and visual prototyping',
  'Debating, reading cases and writing',
  'Analyzing budgets, markets and numbers',
  'Working with tools, machines and hardware',
  'Caring for health and advising people',
  'Fieldwork and working outdoors',
  'Leading teams and organizing projects',
];

/**
 * Evaluates academic eligibility independently from interest matching.
 */
export function checkCourseEligibility(
  course: CourseItem,
  input: Pick<RecommendationInput, 'qualification' | 'stream'>
): EligibilityCheckResult {
  const directLevelMatch = course.afterLevel.includes(input.qualification);
  const streamLower = input.stream.toLowerCase();

  if (directLevelMatch) {
    // Diploma to B.Tech / B.Des lateral entry
    if (
      input.qualification === 'diploma' &&
      (course.id.startsWith('btech') || course.id.startsWith('bdes'))
    ) {
      return {
        status: 'Eligible via Lateral Entry',
        reason: `Diploma students can enter ${course.shortCode} directly or via lateral entry. ${course.sampleEligibility}`,
        isCurrentlyEligible: true,
      };
    }

    if (
      course.stream === 'All Streams' ||
      course.stream === 'Vocational' ||
      input.qualification === '10th' ||
      streamLower.includes('general')
    ) {
      return {
        status: 'Eligible',
        reason: `Open to your ${input.qualification} qualification. ${course.sampleEligibility}`,
        isCurrentlyEligible: true,
      };
    }

    // Specific PCM vs PCB check for Science pathways
    if (course.stream === 'Science') {
      if (course.id === 'mbbs-healthcare' && streamLower.includes('pcm')) {
        return {
          status: 'Stream Prerequisite Check',
          reason: `Medical pathways typically require Biology (PCB) in 12th rather than PCM. ${course.sampleEligibility}`,
          isCurrentlyEligible: false,
        };
      }
      if (
        (course.id === 'btech-cse' || course.id === 'btech-mech') &&
        streamLower.includes('pcb')
      ) {
        return {
          status: 'Stream Prerequisite Check',
          reason: `Engineering degrees typically require Mathematics (PCM) in 12th rather than PCB. ${course.sampleEligibility}`,
          isCurrentlyEligible: false,
        };
      }
      if (streamLower.includes('science')) {
        return {
          status: 'Eligible',
          reason: `Matches your ${input.qualification} (${input.stream}) track. ${course.sampleEligibility}`,
          isCurrentlyEligible: true,
        };
      }
    }

    if (streamLower.includes(course.stream.toLowerCase())) {
      return {
        status: 'Eligible',
        reason: `Matches your ${input.qualification} (${input.stream}) track. ${course.sampleEligibility}`,
        isCurrentlyEligible: true,
      };
    }

    return {
      status: 'Stream Prerequisite Check',
      reason: `Typically expects ${course.stream} background (${course.sampleEligibility})`,
      isCurrentlyEligible: false,
    };
  }

  if (input.qualification === '10th' && course.afterLevel.includes('12th')) {
    return {
      status: 'Next Stage Pathway',
      reason: `Future stage after completing 12th standard or Diploma. ${course.sampleEligibility}`,
      isCurrentlyEligible: false,
    };
  }

  if (
    (input.qualification === '12th' || input.qualification === 'diploma') &&
    course.afterLevel.includes('college')
  ) {
    return {
      status: 'Next Stage Pathway',
      reason: `Postgraduate degree available after completing an undergraduate program. ${course.sampleEligibility}`,
      isCurrentlyEligible: false,
    };
  }

  return {
    status: 'Stream Prerequisite Check',
    reason: `Primarily designed for ${course.afterLevel.join(' / ')} stage. ${course.sampleEligibility}`,
    isCurrentlyEligible: false,
  };
}

/**
 * Pure rule-based course recommendation engine.
 * Computes Interest Match Score (0-100%) from subjects, interests, and preferred activities,
 * and checks academic eligibility separately.
 */
export function generateCourseRecommendations(
  courses: CourseItem[],
  input: RecommendationInput
): CourseRecommendation[] {
  const results: CourseRecommendation[] = courses.map((course) => {
    const matchedSubjects = course.relevantSubjects.filter((sub) =>
      input.favoriteSubjects.includes(sub)
    );
    const matchedInterests = course.relevantInterests.filter((int) =>
      input.interests.includes(int)
    );
    const matchedActivities = course.relevantActivities.filter((act) =>
      input.preferredActivities.includes(act)
    );

    // Weighted rule-based score out of 100
    const subjectPoints = Math.min(40, matchedSubjects.length * 14);
    const interestPoints = Math.min(35, matchedInterests.length * 15);
    const activityPoints = Math.min(25, matchedActivities.length * 15);
    const interestScore = Math.min(100, subjectPoints + interestPoints + activityPoints);

    let interestMatchLevel: CourseRecommendation['interestMatchLevel'] = 'Exploratory Match';
    if (interestScore >= 60) {
      interestMatchLevel = 'High Match';
    } else if (interestScore >= 28) {
      interestMatchLevel = 'Good Match';
    }

    const explanationParts: string[] = [];
    if (matchedSubjects.length > 0) {
      explanationParts.push(`matches your favourite subjects (${matchedSubjects.join(', ')})`);
    }
    if (matchedInterests.length > 0) {
      explanationParts.push(`aligns with your interests in ${matchedInterests.join(', ')}`);
    }
    if (matchedActivities.length > 0) {
      explanationParts.push(`involves activities you enjoy (${matchedActivities.join(', ')})`);
    }

    const whyItMatches =
      explanationParts.length > 0
        ? `Suggested because this course ${explanationParts.join(', and ')}.`
        : `Exploratory option in ${course.field} if you want to branch out beyond your current selections.`;

    const eligibility = checkCourseEligibility(course, input);

    return {
      course,
      interestMatchLevel,
      interestScore,
      subjectPoints,
      interestPoints,
      activityPoints,
      matchedSubjects,
      matchedInterests,
      matchedActivities,
      whyItMatches,
      eligibility,
    };
  });

  // Sort strictly by Interest Match Score first, then by current eligibility
  return results.sort((a, b) => {
    if (b.interestScore !== a.interestScore) {
      return b.interestScore - a.interestScore;
    }
    return Number(b.eligibility.isCurrentlyEligible) - Number(a.eligibility.isCurrentlyEligible);
  });
}

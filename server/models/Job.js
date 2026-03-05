import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a job description'],
    },
    requirements: {
      type: String,
      required: [true, 'Please provide job requirements'],
    },
    responsibilities: {
      type: String,
    },
    skills: [String],
    category: {
      type: String,
      required: [true, 'Please provide a job category'],
      enum: [
        'IT & Software',
        'Marketing',
        'Finance',
        'Healthcare',
        'Education',
        'Engineering',
        'Sales',
        'Customer Service',
        'Human Resources',
        'Design',
        'Other',
      ],
    },
    jobType: {
      type: String,
      required: [true, 'Please specify job type'],
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'],
    },
    experienceLevel: {
      type: String,
      required: [true, 'Please specify experience level'],
      enum: ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'],
    },
    salary: {
      min: {
        type: Number,
        required: [true, 'Please provide minimum salary'],
      },
      max: {
        type: Number,
        required: [true, 'Please provide maximum salary'],
      },
      currency: {
        type: String,
        default: 'USD',
      },
    },
    location: {
      type: String,
      required: [true, 'Please provide job location'],
    },
    remote: {
      type: Boolean,
      default: false,
    },
    companyName: {
      type: String,
      required: [true, 'Please provide company name'],
    },
    companyWebsite: {
      type: String,
    },
    numberOfOpenings: {
      type: Number,
      default: 1,
      min: 1,
    },
    applicationDeadline: {
      type: Date,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'closed', 'pending', 'rejected'],
      default: 'pending',
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    applicationsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search optimization
jobSchema.index({ title: 'text', description: 'text', skills: 'text' });

const Job = mongoose.model('Job', jobSchema);

export default Job;

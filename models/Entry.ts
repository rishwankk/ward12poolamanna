import mongoose, { Schema, Document } from 'mongoose';

export interface IEntry extends Document {
  headOfFamilyName: string;
  mobileNumber: string;
  totalMembers: number;
  hasPatients: string;
  patientDetails?: string;
  hasDisabled: string;
  disabilityDetails?: string;
  otherDifficulties?: string;
  developmentSuggestions?: string;
  createdAt: Date;
}

const EntrySchema: Schema = new Schema({
  headOfFamilyName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  totalMembers: { type: Number, required: true },
  hasPatients: { type: String, enum: ['Yes', 'No'], required: true },
  patientDetails: { type: String },
  hasDisabled: { type: String, enum: ['Yes', 'No'], required: true },
  disabilityDetails: { type: String },
  otherDifficulties: { type: String },
  developmentSuggestions: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Entry || mongoose.model<IEntry>('Entry', EntrySchema);

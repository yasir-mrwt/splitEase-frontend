import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, X, ArrowRight, Check, Loader2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Input from "../components/Input";
import { useGroup } from "../context/GroupContext";

const CreateGroup = () => {
  const navigate = useNavigate();
  const { createGroup, loading } = useGroup();

  const [step, setStep] = useState(1);
  const [groupName, setGroupName] = useState("");
  const [members, setMembers] = useState([""]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addMember = () => {
    if (members.length < 10) {
      setMembers([...members, ""]);
    }
  };

  const removeMember = (index) => {
    if (members.length > 1) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  const updateMember = (index, value) => {
    const newMembers = [...members];
    newMembers[index] = value;
    setMembers(newMembers);

    if (errors[`member-${index}`]) {
      const newErrors = { ...errors };
      delete newErrors[`member-${index}`];
      setErrors(newErrors);
    }
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!groupName.trim()) {
      newErrors.groupName = "Group name required";
    } else if (groupName.length < 3) {
      newErrors.groupName = "At least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    const validMembers = members.filter((m) => m.trim());

    if (validMembers.length < 2) {
      newErrors.members = "Need at least 2 members";
    }

    members.forEach((member, index) => {
      if (member.trim() && member.length < 2) {
        newErrors[`member-${index}`] = "At least 2 characters";
      }
    });

    const uniqueNames = new Set(
      validMembers.map((m) => m.toLowerCase().trim())
    );
    if (uniqueNames.size !== validMembers.length) {
      newErrors.members = "All names must be unique";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleCreateGroup = async () => {
    if (!validateStep2()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const validMembers = members.filter((m) => m.trim());
      const newGroup = await createGroup(groupName, validMembers);

      // Navigate to the group dashboard using the MongoDB ID
      navigate(`/group/${newGroup.id}`);
    } catch (error) {
      console.error("Error creating group:", error);
      setErrors({
        submit: error.message || "Failed to create group. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar showBack onBack={() => navigate("/")} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                step >= 1
                  ? "bg-coral-500 text-white"
                  : "bg-slate-warm-200 text-slate-warm-600"
              }`}
            >
              {step > 1 ? <Check className="w-4 h-4" /> : "1"}
            </div>

            <div
              className={`h-0.5 w-16 transition-colors ${
                step >= 2 ? "bg-coral-500" : "bg-slate-warm-200"
              }`}
            ></div>

            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                step >= 2
                  ? "bg-coral-500 text-white"
                  : "bg-slate-warm-200 text-slate-warm-600"
              }`}
            >
              2
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-3xl font-display font-bold text-slate-warm-900 mb-2">
              {step === 1 ? "Name your group" : "Add members"}
            </h1>
            <p className="text-slate-warm-600">
              {step === 1
                ? "Keep it simple, something everyone will recognize"
                : "Add the people who will be splitting expenses"}
            </p>
          </div>
        </div>

        <div className="border border-slate-warm-200 rounded-xl p-6 sm:p-8">
          {step === 1 ? (
            <div>
              <Input
                label="Group name"
                placeholder="Weekend trip, Apartment 4B, Dinner club..."
                value={groupName}
                onChange={(e) => {
                  setGroupName(e.target.value);
                  if (errors.groupName) {
                    setErrors({ ...errors, groupName: "" });
                  }
                }}
                error={errors.groupName}
                required
                className="mb-6"
              />

              <div className="bg-slate-warm-50 border border-slate-warm-200 rounded-lg p-4 mb-6 text-sm text-slate-warm-700">
                This name will be visible to everyone you share the group link
                with.
              </div>

              <Button fullWidth size="lg" onClick={handleNext}>
                <span>Continue</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          ) : (
            <div>
              <div className="space-y-3 mb-6">
                {members.map((member, index) => (
                  <div key={index} className="flex gap-3">
                    <Input
                      placeholder={`Person ${index + 1}`}
                      value={member}
                      onChange={(e) => updateMember(index, e.target.value)}
                      error={errors[`member-${index}`]}
                      fullWidth
                    />

                    {members.length > 1 && (
                      <button
                        onClick={() => removeMember(index)}
                        className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-slate-warm-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors border border-slate-warm-200"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {errors.members && (
                <p className="text-sm text-red-600 mb-4">{errors.members}</p>
              )}

              {errors.submit && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{errors.submit}</p>
                </div>
              )}

              {members.length < 10 && (
                <button
                  onClick={addMember}
                  className="w-full py-3 border border-dashed border-slate-warm-300 rounded-xl text-slate-warm-600 hover:border-coral-400 hover:text-coral-600 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 mb-6 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add another person
                </button>
              )}

              <div className="bg-slate-warm-50 border border-slate-warm-200 rounded-lg p-4 mb-6 text-sm text-slate-warm-700">
                Just first names work fine. No emails or phone numbers needed.
              </div>

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setStep(1)}
                  fullWidth
                  disabled={isSubmitting}
                >
                  Back
                </Button>

                <Button
                  fullWidth
                  size="lg"
                  onClick={handleCreateGroup}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <span>Create group</span>
                      <Check className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {step === 2 && (
          <p className="mt-6 text-center text-sm text-slate-warm-500">
            You can add or remove members later from the group page
          </p>
        )}
      </main>
    </div>
  );
};

export default CreateGroup;

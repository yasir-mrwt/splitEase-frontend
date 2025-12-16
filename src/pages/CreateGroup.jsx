import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, X, Users, ArrowRight, Check } from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";
import { useGroup } from "../context/GroupContext";

const CreateGroup = () => {
  const navigate = useNavigate();
  const { createGroup } = useGroup();

  const [step, setStep] = useState(1);
  const [groupName, setGroupName] = useState("");
  const [members, setMembers] = useState([""]);
  const [errors, setErrors] = useState({});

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
      newErrors.groupName = "Group name is required";
    } else if (groupName.length < 3) {
      newErrors.groupName = "Group name must be at least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    const validMembers = members.filter((m) => m.trim());

    if (validMembers.length < 2) {
      newErrors.members = "You need at least 2 members";
    }

    members.forEach((member, index) => {
      if (member.trim() && member.length < 2) {
        newErrors[`member-${index}`] = "Name must be at least 2 characters";
      }
    });

    const uniqueNames = new Set(
      validMembers.map((m) => m.toLowerCase().trim())
    );
    if (uniqueNames.size !== validMembers.length) {
      newErrors.members = "All member names must be unique";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleCreateGroup = () => {
    if (validateStep2()) {
      const validMembers = members.filter((m) => m.trim());
      const newGroup = createGroup(groupName, validMembers);
      navigate(`/group/${newGroup.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar showBack onBack={() => navigate("/")} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= 1
                  ? "bg-coral-500 text-white"
                  : "bg-slate-warm-200 text-slate-warm-600"
              }`}
            >
              {step > 1 ? <Check className="w-5 h-5" /> : "1"}
            </div>

            <div
              className={`h-1 w-16 rounded transition-all ${
                step >= 2 ? "bg-coral-500" : "bg-slate-warm-200"
              }`}
            ></div>

            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= 2
                  ? "bg-coral-500 text-white"
                  : "bg-slate-warm-200 text-slate-warm-600"
              }`}
            >
              2
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-bold text-center text-slate-warm-900 mb-3">
            {step === 1 ? "Name your group" : "Add your squad"}
          </h1>

          <p className="text-center text-slate-warm-600 text-lg">
            {step === 1
              ? "Give your expense group a memorable name"
              : "Who's in? Add everyone who will be splitting expenses"}
          </p>
        </div>

        <Card className="animate-scale-in">
          {step === 1 ? (
            <div>
              <Input
                label="Group Name"
                placeholder="e.g., Weekend Trip, Roommate Expenses, Birthday Party"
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

              <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-teal-800">
                  <strong>💡 Pro tip:</strong> Choose a name that everyone will
                  recognize. You'll share this with your group!
                </p>
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={handleNext}
                icon={ArrowRight}
              >
                Continue to Add Members
              </Button>
            </div>
          ) : (
            <div>
              <div className="space-y-3 mb-6">
                {members.map((member, index) => (
                  <div key={index} className="flex gap-3 animate-slide-down">
                    <Input
                      placeholder={`Member ${index + 1} name`}
                      value={member}
                      onChange={(e) => updateMember(index, e.target.value)}
                      error={errors[`member-${index}`]}
                      fullWidth
                    />

                    {members.length > 1 && (
                      <button
                        onClick={() => removeMember(index)}
                        className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-slate-warm-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {errors.members && (
                <p className="text-sm text-red-600 mb-4 animate-slide-down">
                  {errors.members}
                </p>
              )}

              {members.length < 10 && (
                <button
                  onClick={addMember}
                  className="w-full py-3 border-2 border-dashed border-slate-warm-300 rounded-xl text-slate-warm-600 hover:border-coral-400 hover:text-coral-600 hover:bg-coral-50 transition-all flex items-center justify-center gap-2 mb-6"
                >
                  <Plus className="w-5 h-5" />
                  Add Another Member
                </button>
              )}

              <div className="bg-cream-100 border border-cream-300 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-cream-700 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-cream-800">
                    <p className="font-medium mb-1">Just names, nothing else</p>
                    <p className="text-cream-700">
                      No emails, no phone numbers. We keep it simple and
                      private.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setStep(1)}
                  fullWidth
                >
                  Back
                </Button>

                <Button
                  fullWidth
                  size="lg"
                  onClick={handleCreateGroup}
                  icon={Check}
                >
                  Create Group
                </Button>
              </div>
            </div>
          )}
        </Card>

        {step === 2 && (
          <div className="mt-6 text-center text-sm text-slate-warm-600">
            You can add or remove members later
          </div>
        )}
      </main>
    </div>
  );
};

export default CreateGroup;

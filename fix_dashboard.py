import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

bad_block = """                        {hasProgress && (
                          <div className="w-full bg-surface-2 rounded-full h-2 mb-2">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(progress.progressPercent, 100)}%`,
                              }}
                            />
                          </div>
                          {progress.remainingDuration > 0 && (
                            <div className="text-xs text-muted text-right mb-4">
                              <Clock className="w-3 h-3 inline mr-1" />
                              Estimated Time Left: {formatDuration(progress.remainingDuration)}
                            </div>
                          )}
                        )}"""

good_block = """                        {hasProgress && (
                          <>
                            <div className="w-full bg-surface-2 rounded-full h-2 mb-2">
                              <div
                                className="h-full bg-primary rounded-full transition-all duration-500"
                                style={{
                                  width: `${Math.min(progress.progressPercent, 100)}%`,
                                }}
                              />
                            </div>
                            {progress.remainingDuration > 0 && (
                              <div className="text-xs text-muted text-right mb-4">
                                <Clock className="w-3 h-3 inline mr-1" />
                                Estimated Time Left: {formatDuration(progress.remainingDuration)}
                              </div>
                            )}
                          </>
                        )}"""

content = content.replace(bad_block, good_block)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed dashboard.tsx")

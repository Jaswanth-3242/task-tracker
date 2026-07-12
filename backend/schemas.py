from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: str = "pending"


class TaskCreate(TaskBase):
    """Used for POST requests (creating a new task)."""
    pass


class TaskUpdate(BaseModel):
    """Used for PUT requests. All fields optional so partial updates work."""
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None


class TaskResponse(TaskBase):
    """Used for responses — includes DB-generated fields."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime

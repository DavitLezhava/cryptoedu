from app import db
from datetime import datetime, timezone

class BaseModel:
    def save(self):
        db.session.commit()
    def delete(self):
        db.session.delete(self)
        db.session.commit()
    def create(self):
        db.session.add(self)
        db.session.commit()

    create_at = db.Column(
        db.DateTime(timezone=True), 
        default = lambda: datetime.now(timezone.utc), 
        nullable=False
    )
    
    update_at = db.Column(
        db.DateTime(timezone=True), 
        default = lambda: datetime.now(timezone.utc), 
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )

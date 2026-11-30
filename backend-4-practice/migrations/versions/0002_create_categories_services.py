"""Создание категорий и услуг.

Revision ID: 0002_categories_services
Revises: 0001_create_masters
"""

from alembic import op
import sqlalchemy as sa


revision = "0002_categories_services"
down_revision = "0001_create_masters"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "categories",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("name", sa.String(length=100), nullable=False),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_table(
        "services",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("category_id", sa.Integer(), nullable=False),
        sa.Column("title", sa.String(length=100), nullable=False),
        sa.Column("desc", sa.String(length=100), nullable=False),
        sa.Column("duration", sa.Integer(), nullable=False),
        sa.Column("price", sa.Float(), nullable=False),
        sa.CheckConstraint("length(trim(title)) >= 1 AND length(title) <= 100", name="ck_services_title_length"),
        sa.CheckConstraint("length(trim(desc)) >= 1 AND length(desc) <= 100", name="ck_services_desc_length"),
        sa.CheckConstraint("duration >= 30 AND duration <= 180", name="ck_services_duration"),
        sa.CheckConstraint("price > 0", name="ck_services_price_positive"),
        sa.ForeignKeyConstraint(["category_id"], ["categories.id"]),
        sa.PrimaryKeyConstraint("id"),
    )


def downgrade() -> None:
    op.drop_table("services")
    op.drop_table("categories")

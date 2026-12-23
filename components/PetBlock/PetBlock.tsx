"use client";

import Image from "next/image";
import css from "./PetBlock.module.css";

type PetBlockProps = {
  image: string;
  imageClassName?: string;
  alt?: string;
  variant?: "auth" | "addPet";
  pet?: {
    name: string;
    birthday: string;
    emoji: string;
    description: string;
  };
};

export default function PetBlock({
  image,
  imageClassName,
  alt = "",
  variant = "auth",
  pet,
}: PetBlockProps) {
  const isAuth = variant === "auth";
  return (
    <>
      <div
        className={`${css.imageBackground} ${
          !isAuth ? css.addPetBackground : ""
        }`}
      />
      <svg className={css.vectorMobile} aria-hidden="true">
        <use href="/icons.svg#icon-login-vector-mobile" />
      </svg>

      <svg className={css.vector} aria-hidden="true">
        <use href="/icons.svg#icon-login-vector" />
      </svg>
      <div
        className={`${css.photo} ${
          variant === "addPet" ? css.addPetPhoto : ""
        }`}
      >
        <Image
          unoptimized
          alt={alt}
          aria-hidden={!alt}
          src={image}
          width={512}
          height={660}
          sizes="(max-width: 767px) 335px, (max-width: 1279px) 364px, 512px"
          className={
            variant === "addPet"
              ? `${css.photoImageAddPet} ${imageClassName ?? ""}`
              : `${css.photoImage} ${imageClassName ?? ""}`
          }
          loading="eager"
        />
      </div>
      {isAuth && pet && (
        <div className={css.petCard}>
          <div className={css.petCardIcon}>
            <span className={css.petCardEmoji}>{pet.emoji}</span>
          </div>
          <div className={css.petCardText}>
            <div className={css.petCardHeader}>
              <p className={css.petCardName}>{pet.name}</p>
              <div className={css.petCardBirthday}>
                <span>Birthday:</span>
                <strong>{pet.birthday}</strong>
              </div>
            </div>
            <p className={css.petCardDescription}>{pet.description}</p>
          </div>
        </div>
      )}
    </>
  );
}
